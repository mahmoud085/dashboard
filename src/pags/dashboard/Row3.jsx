import { Box, Paper, Stack, Typography } from '@mui/material'
import React from 'react'

// تأكد من صحة مسارات ملفاتك
import Bar from '../Bar/Bar'
import Pie from '../Pie/Pie'
import Geography from '../Geography/Geography'

const Row3 = () => {
    return (
        <Stack 
            direction={{ xs: "column", lg: "row" }} 
            sx={{ 
                width: "100%", 
                gap: 2, 
                mt: 3, 
                alignItems: "stretch"
            }}
        >
            
            {/* 1. كارد الـ Bar Chart */}
            <Paper sx={{ 
                flexGrow: 1, 
                flexShrink: 1,
                flexBasis: { xs: "100%", lg: "33%" }, 
                p: 2, 
                display: "flex", 
                flexDirection: "column" 
            }}>
                
                <Box sx={{ height: "750px", width: "100%" }}>
                    <Bar />
                </Box>
            </Paper>

            {/* 2. كارد الـ Pie Chart */}
            <Paper sx={{ 
                flexGrow: 1, 
                flexShrink: 1,
                flexBasis: { xs: "100%", lg: "33%" }, 
                p: 2, 
                display: "flex", 
                flexDirection: "column" 
            }}>
                
                <Box sx={{ height: "750px", width: "500px" }}>
                    <Pie />
                </Box>
            </Paper>

            {/* 3. كارد الـ Geography Map */}
            <Paper sx={{ 
    flexGrow: 1, 
    flexShrink: 1,
    flexBasis: { xs: "100%", lg: "33%" }, 
    p: 2, 
    display: "flex", 
    flexDirection: "column" 
}}>
    
    {/* 🚀 هنا التعديل: تظبيط الـ Box الخارجي للشاشات الكبيرة فقط */}
    <Box sx={{ 
        height: "750px", 
        width: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",     // وسطنة الخريطة رأسياً
        justifyContent: "center",    // وسطنة الخريطة أفقياً
        overflow: "hidden"
    }}>
        <Geography isDashboard={true} />
    </Box>
</Paper>

        </Stack>
    )
}

export default Row3