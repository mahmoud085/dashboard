import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// 1. تحديث البيانات لتنتهي عند عام 2026 بناءً على طلبك
const data = [
  { year: '2022', Spain: 1000, France: 1500, Germany: 1800 },
  { year: '2023', Spain: 1100, France: 1600, Germany: 1900 },
  { year: '2024', Spain: 1200, France: 1700, Germany: 2000 },
  { year: '2025', Spain: 1260, France: 1709, Germany: 2080 },
  { year: '2026', Spain: 1350, France: 1850, Germany: 2200 }, // 👈 نهاية البيانات عام 2026
];

const StackedBarChart = () => {
  // 2. استدعاء الـ theme الخاص بـ MUI لجلب ألوان الـ Light/Dark Mode تلقائياً
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  return (
    // Box يأخذ عرض الشاشة الكاملة ليتخلص من المربع الصغير 🎯
    <Box sx={{ width: '100%', p: { xs: 1, md: 3 }, boxSizing: 'border-box' }}>
      <Card 
        sx={{ 
          p: 2, 
          borderRadius: 3, 
          boxShadow: isDarkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.05)',
          // التغيير التلقائي لألوان الخلفية بناءً على المود
          bgcolor: theme.palette.background.paper, 
          color: theme.palette.text.primary,
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ px: { xs: 1, sm: 2 } }}>
          {/* العناوين */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.primary.main, mb: 0.5 }}>
            Bar Chart
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
            The minimum wage in Germany, France and Spain (EUR/month) up to 2026
          </Typography>

          {/* حاوية الرسم البياني - الطول 500 لتملأ الشاشة بشكل ممتاز */}
          <Box sx={{ width: '100%', height: 500 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: -15, bottom: 10 }}
              >
                {/* شبكة الخطوط الخلفية تتغير حسب المود */}
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false} 
                  stroke={isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'} 
                />
                
                {/* المحاور تقرأ لون الخط المكتوب من ثيم النظام */}
                <XAxis dataKey="year" stroke={theme.palette.text.secondary} tickLine={false} />
                <YAxis stroke={theme.palette.text.secondary} domain={[0, 6000]} tickLine={false} />
                
                {/* التلميح (Tooltip) يتلون تلقائياً مع المود المختار */}
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme.palette.background.default, 
                    borderColor: theme.palette.divider, 
                    borderRadius: '8px', 
                    color: theme.palette.text.primary 
                  }}
                />
                
                <Legend align="center" verticalAlign="bottom" wrapperStyle={{ paddingTop: '20px' }} />

                {/* الأعمدة المكدسة بألوان متناسقة وثابتة ومريحة للعين في المودين */}
                {/* 1. إسبانيا (الرمادي السفلي) */}
                <Bar 
                  dataKey="Spain" 
                  stackId="a" 
                  fill={isDarkMode ? '#475569' : '#94a3b8'} 
                  name="Spain" 
                  label={{ position: 'inside', fill: '#fff', fontSize: 12, fontWeight: 'bold' }} 
                />
                
                {/* 2. فرنسا (الأزرق الأوسط) */}
                <Bar 
                  dataKey="France" 
                  stackId="a" 
                  fill={isDarkMode ? '#0284c7' : '#0ea5e9'} 
                  name="France" 
                  label={{ position: 'inside', fill: '#fff', fontSize: 12, fontWeight: 'bold' }} 
                />
                
                {/* 3. ألمانيا (الأخضر العلوي) */}
                <Bar 
                  dataKey="Germany" 
                  stackId="a" 
                  fill={isDarkMode ? '#65a30d' : '#84cc16'} 
                  name="Germany" 
                  label={{ position: 'inside', fill: '#fff', fontSize: 12, fontWeight: 'bold' }} 
                />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default StackedBarChart;