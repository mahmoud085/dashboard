import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// 1. البيانات المطابقة تماماً للصورة (وسائل النقل والدول)
const data = [
  { name: 'plane', norway: 800, germany: 590, us: 300, france: 310, japan: 230 },
  { name: 'helicopter', norway: 840, germany: 570, us: 380, france: 150, japan: 130 },
  { name: 'boat', norway: 750, germany: 720, us: 470, france: 400, japan: 250 },
  { name: 'train', norway: 1100, germany: 830, us: 540, france: 330, japan: 160 },
  { name: 'subway', norway: 800, germany: 700, us: 550, france: 460, japan: 220 },
  { name: 'bus', norway: 770, germany: 620, us: 475, france: 200, japan: 100 },
  { name: 'car', norway: 860, germany: 750, us: 620, france: 390, japan: 155 },
  { name: 'moto', norway: 1010, germany: 855, us: 605, france: 560, japan: 260 },
  { name: 'bicycle', norway: 920, germany: 750, us: 520, france: 400, japan: 110 },
  { name: 'horse', norway: 880, germany: 670, us: 380, france: 190, japan: 40 },
  { name: 'skateboard', norway: 720, germany: 650, us: 455, france: 360, japan: 120 },
  { name: 'others', norway: 260, germany: 140, us: 130, france: 100, japan: 30 },
];

const MultiLineChart = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  // دالة مخصصة لعمل مسافة (Gap) بين عناصر الـ Legend في الأسفل
  const renderLegendText = (value) => {
    return <span style={{ marginRight: '24px', fontWeight: 500, textTransform: 'capitalize' }}>{value}</span>;
  };

  return (
    // Box لملء عرض الشاشة بالكامل دون أي تجميد أو تقليص 🎯
    <Box sx={{ width: '100%', p: { xs: 1, md: 3 }, boxSizing: 'border-box' }}>
      <Card 
        sx={{ 
          p: 2, 
          borderRadius: 3, 
          boxShadow: isDarkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.05)',
          bgcolor: theme.palette.background.paper, 
          color: theme.palette.text.primary,
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ px: { xs: 1, sm: 2 } }}>
          {/* العناوين */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.primary.main, mb: 0.5 }}>
            Line Chart
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
            Transportation Count by Country
          </Typography>

          {/* حجم الحاوية كبير (600) ليعطي مرونة وفرد تام للمنحنيات عبر الشاشة */}
          <Box sx={{ width: '100%', height: 550 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 20, right: 20, left: -10, bottom: 10 }}
              >
                {/* شبكة الخطوط الخلفية المربّعة تتوافق مع المود */}
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  horizontal={true}
                  vertical={true}
                  stroke={isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} 
                />
                
                {/* المحاور تقرأ ألوان النصوص والخطوط تلقائياً من نظام الـ MUI ثيم */}
                <XAxis 
                  dataKey="name" 
                  stroke={theme.palette.text.secondary} 
                  tickLine={false}
                  dy={10}
                  style={{ fontSize: '13px', fontWeight: 500 }}
                />
                <YAxis 
                  stroke={theme.palette.text.secondary} 
                  domain={[0, 1100]} 
                  tickLine={false}
                  dx={-5}
                  style={{ fontSize: '13px' }}
                />
                
                {/* الـ Tooltip التفاعلي عند المرور بالماوس */}
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme.palette.background.default, 
                    borderColor: theme.palette.divider, 
                    borderRadius: '8px', 
                    color: theme.palette.text.primary 
                  }}
                />

                {/* الدليل السفلي مع الـ Gap بين العناصر */}
                <Legend 
                  align="center" 
                  verticalAlign="bottom" 
                  iconType="circle"
                  iconSize={10}
                  formatter={renderLegendText} 
                  wrapperStyle={{ paddingTop: '30px' }} 
                />

                {/* 🎯 رسم الخطوط والدوائر المفرغة مطابقة للصورة تماماً */}
                {/* 1. Norway (الفيروزي) */}
                <Line 
                  type="monotone" 
                  dataKey="norway" 
                  stroke="#4db6ac" 
                  strokeWidth={3} 
                  activeDot={{ r: 8 }}
                  dot={{ stroke: '#4db6ac', strokeWidth: 2, r: 5, fill: theme.palette.background.paper }} 
                />
                
                {/* 2. Germany (البرتقالي) */}
                <Line 
                  type="monotone" 
                  dataKey="germany" 
                  stroke="#f59e0b" 
                  strokeWidth={3} 
                  dot={{ stroke: '#f59e0b', strokeWidth: 2, r: 5, fill: theme.palette.background.paper }} 
                />

                {/* 3. US (الأصفر) */}
                <Line 
                  type="monotone" 
                  dataKey="us" 
                  stroke="#facc15" 
                  strokeWidth={3} 
                  dot={{ stroke: '#facc15', strokeWidth: 2, r: 5, fill: theme.palette.background.paper }} 
                />

                {/* 4. France (الوردي/الأحمر) */}
                <Line 
                  type="monotone" 
                  dataKey="france" 
                  stroke="#ff7a55" 
                  strokeWidth={3} 
                  dot={{ stroke: '#ff7a55', strokeWidth: 2, r: 5, fill: theme.palette.background.paper }} 
                />

                {/* 5. Japan (البيج/البني الفاتح) */}
                <Line 
                  type="monotone" 
                  dataKey="japan" 
                  stroke="#edc4a1" 
                  strokeWidth={3} 
                  dot={{ stroke: '#edc4a1', strokeWidth: 2, r: 5, fill: theme.palette.background.paper }} 
                />

              </LineChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default MultiLineChart;