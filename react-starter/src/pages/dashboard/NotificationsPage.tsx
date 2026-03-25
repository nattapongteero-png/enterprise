import React, { useState } from "react";
import { Bell, AlertTriangle, CheckCircle, Zap, Clock, ShieldAlert, FileText, XCircle } from "lucide-react";

const COLORS = {
  navy: "#1E293B",
  azure: "#0284C7",
  govRed: "#BE123C",
  complianceGreen: "#0D9488",
  ink: "#334155",
  muted: "#64748B",
  border: "#E2E8F0",
  background: "#F1F5F9",
};

type NotificationItem = {
  id: number;
  icon: "bell" | "alert" | "check" | "zap" | "clock" | "shield" | "file" | "x";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
};

const iconMap = {
  bell: { component: Bell, color: COLORS.azure, bg: "#DBEAFE" },
  alert: { component: AlertTriangle, color: "#D97706", bg: "#FEF3C7" },
  check: { component: CheckCircle, color: COLORS.complianceGreen, bg: "#CCFBF1" },
  zap: { component: Zap, color: COLORS.complianceGreen, bg: "#CCFBF1" },
  clock: { component: Clock, color: "#D97706", bg: "#FEF3C7" },
  shield: { component: ShieldAlert, color: COLORS.govRed, bg: "#FFE4E6" },
  file: { component: FileText, color: COLORS.azure, bg: "#DBEAFE" },
  x: { component: XCircle, color: COLORS.govRed, bg: "#FFE4E6" },
};

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    icon: "clock",
    title: "คำขออนุมัติใหม่",
    description: "คำขอเพิ่ม Activation SKU-0412 รอการอนุมัติจากคุณ ในโครงการ Q1 Promo Campaign",
    timestamp: "10 นาทีที่แล้ว",
    read: false,
  },
  {
    id: 2,
    icon: "shield",
    title: "Violation ใหม่ตรวจพบ",
    description: "พบการละเมิดกฎ Compliance ในโครงการ ERP Migration - ค่าใช้จ่ายเกิน Threshold 15%",
    timestamp: "25 นาทีที่แล้ว",
    read: false,
  },
  {
    id: 3,
    icon: "x",
    title: "Activation หมดอายุ",
    description: "Activation ID-2045 สำหรับ Cloud Server A หมดอายุแล้ว กรุณาต่ออายุหรือปิดการใช้งาน",
    timestamp: "1 ชั่วโมงที่แล้ว",
    read: false,
  },
  {
    id: 4,
    icon: "check",
    title: "อนุมัติเรียบร้อย",
    description: "คำขอแก้ไข Budget Phase 2 ได้รับการอนุมัติจาก CFO เรียบร้อยแล้ว",
    timestamp: "2 ชั่วโมงที่แล้ว",
    read: true,
  },
  {
    id: 5,
    icon: "zap",
    title: "Activation เปิดใช้งานสำเร็จ",
    description: "Activation ID-2098 สำหรับ API Gateway เปิดใช้งานเรียบร้อย พร้อมใช้งานแล้ว",
    timestamp: "3 ชั่วโมงที่แล้ว",
    read: true,
  },
  {
    id: 6,
    icon: "alert",
    title: "Quota ใกล้หมด",
    description: "API Gateway quota เหลือ 11 จาก 500 - กรุณาพิจารณาเพิ่ม quota ก่อนหมด",
    timestamp: "5 ชั่วโมงที่แล้ว",
    read: false,
  },
  {
    id: 7,
    icon: "file",
    title: "รายงานประจำสัปดาห์พร้อมแล้ว",
    description: "รายงาน Weekly Project Status Report W12/2026 พร้อมดาวน์โหลดแล้ว",
    timestamp: "1 วันที่แล้ว",
    read: true,
  },
  {
    id: 8,
    icon: "bell",
    title: "กำหนดส่งงานใกล้ถึง",
    description: "งาน 'ตรวจสอบเอกสาร Compliance' ในโครงการ IT Infrastructure จะถึงกำหนดภายใน 2 วัน",
    timestamp: "1 วันที่แล้ว",
    read: false,
  },
];

type FilterTab = "all" | "unread" | "read";

const tabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "unread", label: "ยังไม่อ่าน" },
  { key: "read", label: "อ่านแล้ว" },
];

const NotificationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [notifications, setNotifications] = useState(initialNotifications);

  const filtered = notifications.filter((n) => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "read") return n.read;
    return true;
  });

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ backgroundColor: COLORS.background }}>
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: COLORS.navy }}>
          ศูนย์การแจ้งเตือน
        </h1>
        <p className="text-sm mt-1" style={{ color: COLORS.muted }}>
          การแจ้งเตือนทั้งหมดจากทุกโมดูล
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "text-white"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
            style={
              activeTab === tab.key
                ? { backgroundColor: COLORS.azure }
                : { border: `1px solid ${COLORS.border}` }
            }
          >
            {tab.label}
            {tab.key === "unread" && (
              <span className="ml-1.5 bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
                {notifications.filter((n) => !n.read).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filtered.map((notif) => {
          const iconInfo = iconMap[notif.icon];
          const Icon = iconInfo.component;
          return (
            <div
              key={notif.id}
              onClick={() => markAsRead(notif.id)}
              className={`bg-white rounded-xl shadow-sm p-4 flex items-start gap-4 cursor-pointer transition-colors hover:bg-slate-50 ${
                !notif.read ? "border-l-4" : ""
              }`}
              style={!notif.read ? { borderLeftColor: COLORS.azure } : {}}
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: iconInfo.bg }}
              >
                <Icon size={18} style={{ color: iconInfo.color }} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3
                    className={`text-sm ${!notif.read ? "font-semibold" : "font-medium"}`}
                    style={{ color: COLORS.ink }}
                  >
                    {notif.title}
                  </h3>
                  {!notif.read && (
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: COLORS.azure }}
                    />
                  )}
                </div>
                <p className="text-sm mt-1 line-clamp-2" style={{ color: COLORS.muted }}>
                  {notif.description}
                </p>
                <p className="text-xs mt-2" style={{ color: COLORS.muted }}>
                  {notif.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Bell size={40} className="mx-auto mb-3" style={{ color: COLORS.border }} />
            <p className="text-sm" style={{ color: COLORS.muted }}>
              ไม่มีการแจ้งเตือน
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
