import React from 'react';
import { Card, CardContent, Typography, Box, useTheme } from '@mui/material';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';

// ملف الخريطة العالمي عالي الجودة والأبعاد
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// 🎯 الألوان الـ 11 الأصلية من تصميمك بالملي
const colorRange = [
  '#7A0026', // 0.0 - 91k
  '#A81144', // 91k - 180k
  '#D32F2F', // 180k - 270k
  '#F4511E', // 270k - 360k
  '#FB8C00', // 360k - 450k
  '#FDD835', // 450k - 550k
  '#C0CA33', // 550k - 640k
  '#7CB342', // 640k - 730k
  '#00897B', // 730k - 820k
  '#00ACC1', // 820k - 910k
  '#1E88E5', // 910k - 1.0M
];

const getCountryColor = (id) => {
  const numericId = parseInt(id, 10);
  if (isNaN(numericId)) return '#5A5A5A'; 
  const colorIndex = numericId % colorRange.length;
  return colorRange[colorIndex];
};

const legendLabels = [
  "0.0 - 91k", "91k - 180k", "180k - 270k", "270k - 360k", "360k - 450k",
  "450k - 550k", "550k - 640k", "640k - 730k", "730k - 820k", "820k - 910k", "910k - 1.0M"
];

// 🚀 تفعيل الـ Props هنا (مع جعل القيمة الافتراضية false)
const GeographyChart = ({ data, isDashboard = false }) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  return (
    // الحاوية الخارجية مفرودة تماماً بدون أي هوامش تضيق المساحة 🎯
    <Box sx={{ width: '100%', p: { xs: 0, md: 2 }, boxSizing: 'border-box' }}>
      <Card 
        sx={{ 
          p: 0, // تصفير الـ padding لفرش المحتوى للأطراف
          borderRadius: 3, 
          boxShadow: isDarkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.05)',
          bgcolor: theme.palette.background.paper, 
          color: theme.palette.text.primary,
          transition: 'all 0.3s ease',
          overflow: 'hidden' 
        }}
      >
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          
          {/* العناوين المخصصة */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#29B6F6', mb: 0.5, px: 3, pt: 3 }}>
            Geography
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 3, px: 3 }}>
            Simple Geography Chart
          </Typography>

          {/* الخريطة العريضة المفرودة ملو الشاشة بالملي بدون أي حواف يمين أو شمال */}
          <Box sx={{ width: '100%', mx: 0, px: 0 }}>
            {/* الحاوية الأساسية للخريطة ممتدة 100% وبنفس البوردر المحيط بالتصميم */}
            <Box sx={{ 
              width: '100%', 
              height: '520px', 
              bgcolor: isDarkMode ? '#0F172A' : '#FAFAFA', 
              position: 'relative',
              overflow: 'hidden',
              border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0',
              borderRadius: '0px 0px 12px 12px'
            }}>
              
              {/* 🎯 الـ Legend يختفي تماماً لو isDashboard بـ true */}
              {!isDashboard && (
                <Box sx={{ 
                  display: 'flex', 
                  // 🚀 في الموبايل هيكون row (أفقي) عشان مياخدش ارتفاع، وفي الشاشات الكبيرة column (رأسي)
                  flexDirection: { xs: 'row', md: 'column' }, 
                  flexWrap: 'wrap', // عشان لو العناصر كتيرة في الموبايل تنزل سطر جديد تلقائي
                  gap: { xs: '8px', md: '4px' },
                  zIndex: 10,
                  position: 'absolute',
                  
                  // 🚀 تظبيط المكان والارتفاع حسب حجم الشاشة
                  bottom: { xs: 10, md: 25 }, // قريب جداً من الحافة تحت في الموبايل
                  left: { xs: 10, md: 25 },
                  right: { xs: 10, md: 'auto' }, // في الموبايل هيتمدد بعرض الشاشة الصغير
                  
                  p: { xs: 1, md: 2 }, // حشو أقل في الموبايل عشان يوفر مساحة
                  borderRadius: 2,
                  
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(30, 30, 30, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                  border: `1px solid ${theme.palette.divider}`, 
                  boxShadow: theme.palette.mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                  {legendLabels.map((label, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ 
                        width: { xs: 10, md: 14 }, // مربعات ألوان أصغر في الموبايل
                        height: { xs: 10, md: 14 }, 
                        bgcolor: colorRange[index], 
                        borderRadius: '2px' 
                      }} />
                      <Typography sx={{ 
                        color: theme.palette.text.primary, 
                        fontWeight: 600, 
                        fontSize: { xs: '9px', md: '11px' } // خط أصغر في الموبايل عشان يوفر مساحة للخريطة
                      }}>
                        {label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}

              {/* المكون الفعلي للخريطة ممتد ومطاطي بكامل بكسلات العرض للشاشة */}
              <ComposableMap 
                projection="geoMercator"
                // 💥 تم تعديل الـ scale لـ 145 والـ center لفرش القارات أفقياً بالكامل لتبدأ بجانب البيانات مباشرة
                projectionConfig={{ 
                  scale: 140, 
                  center: [15, 40] 
                }} 
                style={{ width: "100%", height: "100%" }}
              >
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      // تخطي رسم القارة القطبية الجنوبية (Antarctica) لتطابق شكل الخريطة المفرودة العريضة بالصورة تماماً
                      if (geo.properties.CONTINENT === "Antarctica" || geo.id === "010") return null;

                      const countryColor = getCountryColor(geo.id);
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={countryColor} 
                          stroke={isDarkMode ? "#0F172A" : "#FFFFFF"} 
                          strokeWidth={0.6} 
                          style={{
                            default: { outline: "none" },
                            hover: { fill: theme.palette.primary.light, outline: "none", cursor: 'pointer' },
                            pressed: { outline: "none" },
                          }}
                        />
                      );
                    })
                  }
                </Geographies>
              </ComposableMap>
            </Box>
          </Box>

        </CardContent>
      </Card>
    </Box>
  );
};

export default GeographyChart;