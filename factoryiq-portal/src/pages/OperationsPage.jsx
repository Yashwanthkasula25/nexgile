import { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import RealTimeHistoryPanel from "../components/dashboard/RealTimeHistoryPanel";
import GlobalSearchPanel from "../components/dashboard/GlobalSearchPanel";
import NotificationsPanel from "../components/dashboard/NotificationsPanel";
import BulkDownloadPanel from "../components/dashboard/BulkDownloadPanel";
import CrudPanel from "../components/dashboard/CrudPanel";
import {
  createOperationsItem,
  deleteOperationsItem,
  ingestEvent,
  markAllNotificationsRead,
  markNotificationRead,
  saveSearchView,
  setLiveFeedPaused,
  updateOperationsItem,
} from "../store/portalSlice";

const eventTemplates = [
  {
    kind: "Delay",
    severity: "high",
    module: "program",
    project: "PRG-205",
    site: "Austin",
    message: "Critical path delay: fixture qualification moved by +1 day",
  },
  {
    kind: "Quality",
    severity: "high",
    module: "quality",
    project: "PRG-101",
    site: "Chennai",
    message: "Out-of-control alert from AOI lane-2",
  },
  {
    kind: "Cert Expiry",
    severity: "medium",
    module: "quality",
    project: "PRG-205",
    site: "Austin",
    message: "NADCAP document expires in 10 days",
  },
  {
    kind: "Shipment Exception",
    severity: "medium",
    module: "supplychain",
    project: "PRG-310",
    site: "Pune",
    message: "Container delay flagged at customs transfer",
  },
  {
    kind: "ECO Change",
    severity: "medium",
    module: "program",
    project: "PRG-101",
    site: "Chennai",
    message: "ECO-48 released, BOM revision incremented",
  },
];

const recordFields = [
  { key: "id", label: "Record ID" },
  { key: "type", label: "Type" },
  { key: "module", label: "Module" },
  { key: "title", label: "Title" },
  { key: "project", label: "Project" },
  { key: "site", label: "Site" },
  { key: "status", label: "Status" },
  { key: "tagsText", label: "Tags (comma-separated)" },
];

const timelineFields = [
  { key: "id", label: "Event ID" },
  { key: "kind", label: "Kind" },
  { key: "severity", label: "Severity" },
  { key: "module", label: "Module" },
  { key: "project", label: "Project" },
  { key: "site", label: "Site" },
  { key: "message", label: "Message" },
  { key: "at", label: "Timestamp (epoch)", type: "number" },
];

const notificationFields = [
  { key: "id", label: "Notification ID" },
  { key: "kind", label: "Kind" },
  { key: "severity", label: "Severity" },
  { key: "message", label: "Message" },
  { key: "project", label: "Project" },
  { key: "site", label: "Site" },
  { key: "sourceEventId", label: "Source Event ID" },
  { key: "at", label: "Timestamp (epoch)", type: "number" },
];

const packageFields = [
  { key: "id", label: "Package ID" },
  { key: "name", label: "Name" },
  { key: "packageType", label: "Type" },
  { key: "artifactTypesText", label: "Artifact Types (comma-separated)" },
  { key: "description", label: "Description" },
];

function isVisibleToUser(item, user) {
  if (!user || user.role === "admin") return true;
  const projectOk = user.allowedProjects.includes(item.project);
  const siteOk = user.allowedSites.includes(item.site);
  const typeOk = item.type ? user.allowedArtifactTypes.includes(item.type) : true;
  return projectOk && siteOk && typeOk;
}

function latestByKind(timeline, kind) {
  return timeline.find((t) => t.kind === kind);
}

function OperationsPage() {
  const dispatch = useDispatch();
  const templateCursor = useRef(0);
  const { user } = useSelector((state) => state.auth);
  const { records, timeline, notifications, savedViews, downloadPackages, liveFeedPaused } = useSelector(
    (state) => state.portal
  );

  const scopedRecords = useMemo(() => records.filter((r) => isVisibleToUser(r, user)), [records, user]);
  const crudRecords = useMemo(
    () =>
      scopedRecords.map((r) => ({
        ...r,
        tagsText: Array.isArray(r.tags) ? r.tags.join(", ") : "",
      })),
    [scopedRecords]
  );
  const scopedTimeline = useMemo(() => timeline.filter((t) => isVisibleToUser(t, user)).slice(0, 12), [timeline, user]);
  const scopedNotifications = useMemo(
    () => notifications.filter((n) => isVisibleToUser(n, user)).slice(0, 12),
    [notifications, user]
  );
  const crudPackages = useMemo(
    () =>
      downloadPackages.map((p) => ({
        ...p,
        artifactTypesText: Array.isArray(p.artifactTypes) ? p.artifactTypes.join(", ") : "",
      })),
    [downloadPackages]
  );

  const snapshot = useMemo(() => {
    const latestDelay = latestByKind(scopedTimeline, "Delay");
    const latestQuality = latestByKind(scopedTimeline, "Quality");
    const latestShipment = latestByKind(scopedTimeline, "Shipment Exception");
    const latestEco = latestByKind(scopedTimeline, "ECO Change");
    return [
      {
        label: "Milestone Status",
        value: latestDelay ? latestDelay.project : "No active delays",
        detail: latestDelay ? latestDelay.message : "On schedule",
      },
      {
        label: "Quality Events",
        value: latestQuality ? latestQuality.project : "No critical quality events",
        detail: latestQuality ? latestQuality.message : "Within control limits",
      },
      {
        label: "Shipment Exceptions",
        value: latestShipment ? latestShipment.project : "No current exceptions",
        detail: latestShipment ? latestShipment.message : "Logistics healthy",
      },
      {
        label: "Recent Engineering Change",
        value: latestEco ? latestEco.project : "No recent ECO",
        detail: latestEco ? latestEco.message : "No pending ECO alerts",
      },
    ];
  }, [scopedTimeline]);

  useEffect(() => {
    if (liveFeedPaused) return undefined;
    const timer = setInterval(() => {
      const next = eventTemplates[templateCursor.current % eventTemplates.length];
      templateCursor.current += 1;
      dispatch(
        ingestEvent({
          ...next,
          id: `EVT-${Date.now()}`,
          at: Date.now(),
        })
      );
    }, 7000);
    return () => clearInterval(timer);
  }, [dispatch, liveFeedPaused]);

  return (
    <>
      <h2>Operations Workspace</h2>
      <p>
        Implements key functional requirements: real-time auditable history, global search/navigation with saved
        views, event-triggered notifications, and bulk package downloads.
      </p>

      <RealTimeHistoryPanel
        timeline={scopedTimeline}
        snapshot={snapshot}
        liveFeedPaused={liveFeedPaused}
        onToggleLiveFeed={(val) => dispatch(setLiveFeedPaused(val))}
      />
      <GlobalSearchPanel
        records={scopedRecords}
        savedViews={savedViews}
        onSaveView={(payload) => dispatch(saveSearchView(payload))}
      />
      <NotificationsPanel
        notifications={scopedNotifications}
        onMarkRead={(id) => dispatch(markNotificationRead(id))}
        onMarkAllRead={() => dispatch(markAllNotificationsRead())}
      />
      <BulkDownloadPanel packages={downloadPackages} records={scopedRecords} user={user} />

      <h3>Operations CRUD</h3>
      <CrudPanel
        title="Records"
        rows={crudRecords}
        fields={recordFields}
        onCreate={(item) =>
          dispatch(
            createOperationsItem({
              entity: "records",
              item: {
                ...item,
                tags: String(item.tagsText || "")
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
                updatedAt: Date.now(),
              },
            })
          )
        }
        onUpdate={(id, changes) =>
          dispatch(
            updateOperationsItem({
              entity: "records",
              id,
              changes: {
                ...changes,
                tags: String(changes.tagsText || "")
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
                updatedAt: Date.now(),
              },
            })
          )
        }
        onDelete={(id) => dispatch(deleteOperationsItem({ entity: "records", id }))}
      />
      <CrudPanel
        title="Timeline Events"
        rows={scopedTimeline}
        fields={timelineFields}
        onCreate={(item) =>
          dispatch(
            createOperationsItem({
              entity: "timeline",
              item: { ...item, at: item.at || Date.now() },
            })
          )
        }
        onUpdate={(id, changes) => dispatch(updateOperationsItem({ entity: "timeline", id, changes }))}
        onDelete={(id) => dispatch(deleteOperationsItem({ entity: "timeline", id }))}
      />
      <CrudPanel
        title="Notifications"
        rows={scopedNotifications}
        fields={notificationFields}
        onCreate={(item) =>
          dispatch(
            createOperationsItem({
              entity: "notifications",
              item: { ...item, at: item.at || Date.now(), read: false },
            })
          )
        }
        onUpdate={(id, changes) => dispatch(updateOperationsItem({ entity: "notifications", id, changes }))}
        onDelete={(id) => dispatch(deleteOperationsItem({ entity: "notifications", id }))}
      />
      <CrudPanel
        title="Download Packages"
        rows={crudPackages}
        fields={packageFields}
        onCreate={(item) =>
          dispatch(
            createOperationsItem({
              entity: "downloadPackages",
              item: {
                ...item,
                artifactTypes: String(item.artifactTypesText || "")
                  .split(",")
                  .map((v) => v.trim())
                  .filter(Boolean),
              },
            })
          )
        }
        onUpdate={(id, changes) =>
          dispatch(
            updateOperationsItem({
              entity: "downloadPackages",
              id,
              changes: {
                ...changes,
                artifactTypes: String(changes.artifactTypesText || "")
                  .split(",")
                  .map((v) => v.trim())
                  .filter(Boolean),
              },
            })
          )
        }
        onDelete={(id) => dispatch(deleteOperationsItem({ entity: "downloadPackages", id }))}
      />
    </>
  );
}

export default OperationsPage;
