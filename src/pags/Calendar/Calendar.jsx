import React, { useState, useMemo, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

// استيراد مكونات MUI المطلوبة واستدعاء الـ useTheme
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Stack, 
  Chip, 
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  useTheme
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const Clendar = () => {
  // استدعاء الثيم الحالي للموقع لقلب الألوان ديناميكياً
  const theme = useTheme();

  // 1. تحميل الأحداث الافتراضية من الـ LocalStorage إذا وجدت
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem('persistent_calendar_events');
    return savedEvents ? JSON.parse(savedEvents) : [
      { id: "1", title: "Product Sync", start: "2026-06-27T09:30:00", end: "2026-06-27T10:15:00", color: "#8B5CF6" },
      { id: "2", title: "Design Review", start: "2026-06-27T11:00:00", end: "2026-06-27T12:00:00", color: "#3B82F6" },
      { id: "3", title: "Coffee with Sarah", start: "2026-06-27T14:00:00", end: "2026-06-27T14:30:00", color: "#EC4899" },
      { id: "4", title: "Engineering Standup", start: "2026-06-27T16:00:00", end: "2026-06-27T16:30:00", color: "#10B981" },
      { id: "5", title: "Quarterly Roadmap", start: "2026-06-29T10:00:00", color: "#8B5CF6" },
      { id: "6", title: "Client Demo — Acme", start: "2026-06-30T15:00:00", color: "#3B82F6" },
      { id: "7", title: "Team Offsite Planning", start: "2027-07-02T09:30:00", color: "#10B981" },
      { id: "8", title: "1:1 with Alex", start: "2027-07-03T13:00:00", color: "#EC4899" },
    ];
  });

  // التحكم في ديالوج الحذف
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedEventTitle, setSelectedEventTitle] = useState('');

  // 2. تتبع الـ State وحفظ أي تعديل تلقائياً في المتصفح
  useEffect(() => {
    localStorage.setItem('persistent_calendar_events', JSON.stringify(events));
  }, [events]);

  // 3. تثبيت تاريخ اليوم الحالي للتصنيفات الجانبية
  const today = useMemo(() => new Date("2026-06-27"), []);

  const isSameDay = (dateA, dateB) => {
    const a = new Date(dateA);
    const b = new Date(dateB);
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  };

  // 4. فلترة أحداث اليوم الحالي
  const todaysEvents = useMemo(() => {
    return events
      .filter(e => isSameDay(e.start, today))
      .sort((a, b) => new Date(a.start) - new Date(b.start));
  }, [events, today]);

  // 5. فلترة الأحداث القادمة
  const upcomingEvents = useMemo(() => {
    return events
      .filter(e => new Date(e.start) > today && !isSameDay(e.start, today))
      .sort((a, b) => new Date(a.start) - new Date(b.start))
      .slice(0, 4);
  }, [events, today]);

  // تنسيق الوقت
  const fmtTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  // معالجة إضافة حدث جديد وحفظه
  const handleDateSelect = (selectInfo) => {
    let title = prompt("اكتب النوتة أو الحدث الجديد هنا:");
    let calendarApi = selectInfo.view.calendar;
    calendarApi.unselect();

    if (title && title.trim() !== "") {
      setEvents([
        ...events,
        {
          id: String(Date.now()),
          title: title,
          start: selectInfo.startStr,
          end: selectInfo.endStr,
          color: "#3B82F6"
        }
      ]);
    }
  };

  // فتح نافذة تأكيد الحذف عند الضغط على أي حدث في التقويم
  const handleEventClick = (clickInfo) => {
    setSelectedEventId(clickInfo.event.id);
    setSelectedEventTitle(clickInfo.event.title);
    setIsDeleteOpen(true);
  };

  // فتح نافذة التأكيد عند الضغط على أيقونة السلة من الشريط الجانبي
  const handleSidebarDeleteClick = (id, title) => {
    setSelectedEventId(id);
    setSelectedEventTitle(title);
    setIsDeleteOpen(true);
  };

  // دالة الحذف النهائي
  const handleConfirmDelete = () => {
    if (selectedEventId) {
      const filtered = events.filter(e => e.id !== selectedEventId);
      setEvents(filtered);
      setIsDeleteOpen(false);
      setSelectedEventId(null);
    }
  };

  return (
    <Box 
      sx={{ 
         
        display: "grid", 
        gap: 1, 
        gridTemplateColumns: { xs: "1fr", lg: "1fr 360px" }, 
        bgcolor: theme.palette.background.default, // 🚀 يقلب حسب المود الحالي تلقائياً
        minHeight: "100vh" 
      }}
    >
      
      {/* القسم الأيسر: التقويم */}
      <Card 
        sx={{ 
          p: 2, 
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)", 
          borderRadius: 3, 
          bgcolor: theme.palette.background.paper, // 🚀 يقلب حسب المود الحالي
          
          // 🔥 السر هنا: تظبيط وتعديل كلاسات FullCalendar الداخلية لتقرأ الدارك واللايت مود بدقة
          "& .fc": {
            color: theme.palette.text.primary,
          },
          "& .fc-theme-standard td, & .fc-theme-standard th": {
            borderColor: theme.palette.divider,
          },
          "& .fc-col-header-cell": {
            bgcolor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.05)" : "#f8f9fa",
          },
          "& .fc-daygrid-day-number, & .fc-col-header-cell-cushion": {
            color: `${theme.palette.text.primary} !important`,
            textDecoration: "none !important",
          },
          "& .fc-button": {
            bgcolor: `${theme.palette.action.selected} !important`,
            color: `${theme.palette.text.primary} !important`,
            border: `1px solid ${theme.palette.divider} !important`,
            textTransform: "capitalize",
            "&:hover": {
              bgcolor: `${theme.palette.action.hover} !important`,
            },
          },
          "& .fc-button-active": {
            bgcolor: `${theme.palette.primary.main} !important`,
            color: "#fff !important",
          },
          "& .fc-day-today": {
            bgcolor: `${theme.palette.mode === "dark" ? "rgba(255, 193, 7, 0.1)" : "rgba(255, 193, 7, 0.15)"} !important`,
          }
        }}
      >
        <Stack sx={{textAlign:"center"}}>
        <Typography sx={{ fontSize: "30px", color: theme.palette.secondary.main }}>
          calender
        </Typography>
        <Typography sx={{marginBottom:"10px"}}>
          Welcom to your calender
        </Typography>
      </Stack>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          height="80vh"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          buttonText={{
            today: "Today",
            month: "Month",
            week: "Week",
            day: "Day",
          }}
          selectable={true}
          select={handleDateSelect}
          eventClick={handleEventClick}
          editable={true}
          events={events}
        />
      </Card>

      {/* القسم الأيمن: الـ Sidebar */}
      <Stack spacing={3}>
        
        {/* كارت أحداث اليوم */}
        <Card sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", bgcolor: theme.palette.background.paper }}>
          <CardContent>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Today</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Sat, Jun 27</Typography>
              </Box>
              <Chip 
                label={`${todaysEvents.length} events`} 
                size="small" 
                sx={{ bgcolor: "rgba(139,92,246,0.1)", color: "#8B5CF6", fontWeight: 600 }} 
              />
            </Stack>

            <Stack spacing={1.5}>
              {todaysEvents.map((e) => (
                <Box 
                  key={e.id} 
                  sx={{ 
                    p: 2, 
                    borderRadius: 2, 
                    borderLeft: `4px solid ${e.color || '#8B5CF6'}`,
                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                    borderTop: `1px solid ${theme.palette.divider}`,
                    borderRight: `1px solid ${theme.palette.divider}`,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{e.title}</Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {e.end ? `${fmtTime(e.start)} - ${fmtTime(e.end)}` : fmtTime(e.start)}
                    </Typography>
                  </Box>
                  <IconButton size="small" onClick={() => handleSidebarDeleteClick(e.id, e.title)}>
                    <DeleteIcon fontSize="small" color="error" />
                  </IconButton>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* كارت الأحداث القادمة */}
        <Card sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", bgcolor: theme.palette.background.paper }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Upcoming events</Typography>
            <Stack divider={<Divider flexItem />} spacing={1.5}>
              {upcomingEvents.map((e) => (
                <Stack key={e.id} direction="row" spacing={2} sx={{ alignItems: "center", pt: 1, justifyContent: 'space-between' }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                    {/* شارة التاريخ الجانبية الصغيرة */}
                    <Box sx={{ 
                      width: 50, 
                      textAlign: "center", 
                      p: 0.5, 
                      borderRadius: 1.5, 
                      bgcolor: `${e.color}15`, 
                      border: `1px solid ${e.color}30` 
                    }}>
                      <Typography variant="caption" sx={{ color: e.color, fontWeight: 700, display: "block" }}>
                        {new Date(e.start).toLocaleDateString([], { month: 'short' }).toUpperCase()}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1 }}>
                        {new Date(e.start).getDate()}
                      </Typography>
                    </Box>
                    
                    {/* تفاصيل الحدث */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{e.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(e.start).toLocaleDateString([], { weekday: 'long' })}
                      </Typography>
                    </Box>
                  </Stack>

                  <IconButton size="small" onClick={() => handleSidebarDeleteClick(e.id, e.title)}>
                    <DeleteIcon fontSize="small" color="error" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>

      </Stack>

      {/* نافذة ديالوج تأكيد الحذف */}
      <Dialog open={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}>
        <DialogTitle sx={{ fontWeight: 600 }}>حذف الحدث</DialogTitle>
        <DialogContent>
          <Typography>
            هل أنت متأكد من أنك تريد حذف الحدث "{selectedEventTitle}" بشكل نهائي؟
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setIsDeleteOpen(false)} color="inherit">إلغاء</Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">حذف نهائي</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default Clendar;