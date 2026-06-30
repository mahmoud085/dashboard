import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'HTML', value: 595, color: '#ff7a55' },       
  { name: 'CSS', value: 151, color: '#facc15' }, 
  { name: 'javascript', value: 316, color: '#f59e0b' },       
  { name: 'react', value: 209, color: '#4db6ac' },        
  { name: 'mui', value: 98, color: '#edc4a1' },        
];

const SimplePieChart = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  // 🎯 دالة ذكية ترسم النص بره بالأسهم وبنفس الوقت تطبع الرقم جوه جسم الدائرة
  const renderCustomizedLabel = (props) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, value, name } = props;
    
    const RADIAN = Math.PI / 180;
    
    // 1. حساب مكان الرقم (جوه الدائرة بالظبط)
    const radiusInside = innerRadius + (outerRadius - innerRadius) * 0.5;
    const xInside = cx + radiusInside * Math.cos(-midAngle * RADIAN);
    const yInside = cy + radiusInside * Math.sin(-midAngle * RADIAN);

    // 2. حساب مكان النص والأسهم (بره الدائرة)
    const sin = Math.sin(-midAngle * RADIAN);
    const cos = Math.cos(-midAngle * RADIAN);
    const sx = cx + outerRadius * cos;
    const sy = cy + outerRadius * sin;
    const mx = cx + (outerRadius + 20) * cos;
    const my = cy + (outerRadius + 20) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    return (
      <g>
        {/* 💥 الرقم المكتوب بالخط الأبيض جوه جسم الدائرة الملونة */}
        <text 
          x={xInside} 
          y={yInside} 
          fill="#fff" 
          textAnchor="middle" 
          dominantBaseline="central"
          style={{ fontWeight: 'bold', fontSize: '14px' }}
        >
          {value}
        </text>

        {/* 💥 الأسهم (الخطوط الموصلة للبيانات بره) */}
        <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={isDarkMode ? '#94a3b8' : '#64748b'} strokeWidth={1.5} fill="none" />
        <circle cx={ex} cy={ey} r={2} fill={isDarkMode ? '#94a3b8' : '#64748b'} />
        
        {/* 💥 النص المكتوب بره الدايرة (اسم اللغة) */}
        <text 
          x={ex + (cos >= 0 ? 1 : -1) * 12} 
          y={ey} 
          textAnchor={textAnchor} 
          fill={theme.palette.text.primary} 
          dominantBaseline="central"
          style={{ fontSize: '13px', fontWeight: 500 }}
        >
          {name}
        </text>
      </g>
    );
  };

  const renderLegendText = (value) => {
    return <span style={{ marginRight: '24px', fontWeight: 500 }}>{value}</span>;
  };

  return (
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
          <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.primary.main, mb: 0.5 }}>
            Pie Chart
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 4 }}>
            Simple Pie Chart
          </Typography>

          {/* حجم الحاوية الكبير المناسب للشاشة والأسهم */}
          <Box sx={{ width: '100%', height: 500 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%" 
                  cy="50%" 
                  innerRadius={110} // السمك والحجم الكبير المطلوب
                  outerRadius={180} 
                  paddingAngle={3}   
                  dataKey="value"
                  label={renderCustomizedLabel} // استدعاء الدالة السحرية للأسهم والأرقام معاً
                  labelLine={false} // قمنا ببناء الأسهم برمجياً داخل الدالة فلا نحتاج للخط التلقائي المسبب للمشاكل
                >
                  {/* تلوين الـ Cells بشكل صريح ومضمون 100% 🎯 */}
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      stroke={theme.palette.background.paper} 
                      strokeWidth={3} 
                    />
                  ))}
                </Pie>

                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: theme.palette.background.default, 
                    borderColor: theme.palette.divider, 
                    borderRadius: '8px', 
                    color: theme.palette.text.primary 
                  }}
                />

                <Legend 
                  align="center" 
                  verticalAlign="bottom" 
                  iconType="circle"
                  iconSize={10}
                  formatter={renderLegendText} 
                  wrapperStyle={{ paddingTop: '40px' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SimplePieChart;