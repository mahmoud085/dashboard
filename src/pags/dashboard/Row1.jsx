import { Box, Paper, Stack, Typography, useTheme } from '@mui/material'
import React from 'react'
import EmailIcon from '@mui/icons-material/Email';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import TrafficIcon from '@mui/icons-material/Traffic';
import { ResponsivePie } from '@nivo/pie';

const Row1 = () => {
    const theme = useTheme();

    // 1. ألوان الكارت الأول (درجات البرتقالي والبيج)
    const data1 = [
        { id: '1', value: 350, color: '#FF7F50' }, 
        { id: '2', value: 150, color: '#E9967A' },     
        { id: '3', value: 200, color: '#D2B48C' },     
    ];

    // 2. ألوان الكارت الثاني (درجات الأخضر والـ Teal)
    const data2 = [
        { id: '1', value: 400, color: '#4db6ac' }, 
        { id: '2', value: 250, color: '#00897b' },     
        { id: '3', value: 150, color: '#b2dfdb' },     
    ];

    // 3. ألوان الكارت الثالث (درجات الأزرق والبنفسجي)
    const data3 = [
        { id: '1', value: 300, color: '#29b6f6' }, 
        { id: '2', value: 300, color: '#ab47bc' },     
        { id: '3', value: 200, color: '#e1bee7' },     
    ];

    // 4. ألوان الكارت الرابع (درجات الوردي والأحمر الهادئ)
    const data4 = [
        { id: '1', value: 500, color: '#ec407a' }, 
        { id: '2', value: 200, color: '#ff8a80' },     
        { id: '3', value: 100, color: '#f8bbd0' },     
    ];

    return (
        <Stack direction={"row"} sx={{ flexWrap: "wrap", gap: 1, justifyContent: { xs: "center", md: "space-between" } }}>
            
            {/* Card 1: Emails */}
            <Paper sx={{ minWidth: "333px", flexGrow: 1, p: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Stack sx={{ gap: 1 }}>
                    <EmailIcon sx={{ fontSize: "23px", color: theme.palette.secondary.main }} />
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        12.361
                    </Typography>
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        Emails Sent
                    </Typography>
                </Stack>
                <Stack sx={{ gap: 1, alignItems: "center" }}>
                    <Box sx={{ height: "80px", width: "80px" }}> 
                        <ResponsivePie
                            data={data1} // <-- بيانات الكارت الأول
                            margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
                            innerRadius={0.6}
                            padAngle={1}
                            cornerRadius={2}
                            colors={{ datum: 'data.color' }}
                            enableArcLinkLabels={false}
                            enableArcLabels={false}
                            isInteractive={true}
                        />
                    </Box>
                    <Typography variant='body2' sx={{ fontSize: "15px", fontWeight: "bold" }}>
                        +14%
                    </Typography>
                </Stack>
            </Paper>

            {/* Card 2: Sales */}
            <Paper sx={{ minWidth: "333px", flexGrow: 1, p: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Stack sx={{ gap: 1 }}>
                    <PointOfSaleIcon sx={{ fontSize: "23px", color: theme.palette.secondary.main }} />
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        431.225
                    </Typography>
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        Sales obtained
                    </Typography>
                </Stack>
                <Stack sx={{ gap: 1, alignItems: "center" }}>
                    <Box sx={{ height: "80px", width: "80px" }}> 
                        <ResponsivePie
                            data={data2} // <-- بيانات الكارت الثاني
                            margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
                            innerRadius={0.6}
                            padAngle={1}
                            cornerRadius={2}
                            colors={{ datum: 'data.color' }}
                            enableArcLinkLabels={false}
                            enableArcLabels={false}
                            isInteractive={true}
                        />
                    </Box>
                    <Typography variant='body2' sx={{ fontSize: "15px", fontWeight: "bold" }}>
                        +21%
                    </Typography>
                </Stack>
            </Paper>

            {/* Card 3: New Clients */}
            <Paper sx={{ minWidth: "333px", flexGrow: 1, p: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Stack sx={{ gap: 1 }}>
                    <PersonAddAlt1Icon sx={{ fontSize: "23px", color: theme.palette.secondary.main }} />
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        32.441
                    </Typography>
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        New Clients
                    </Typography>
                </Stack>
                <Stack sx={{ gap: 1, alignItems: "center" }}>
                    <Box sx={{ height: "80px", width: "80px" }}> 
                        <ResponsivePie
                            data={data3} // <-- بيانات الكارت الثالث
                            margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
                            innerRadius={0.6}
                            padAngle={1}
                            cornerRadius={2}
                            colors={{ datum: 'data.color' }}
                            enableArcLinkLabels={false}
                            enableArcLabels={false}
                            isInteractive={true}
                        />
                    </Box>
                    <Typography variant='body2' sx={{ fontSize: "15px", fontWeight: "bold" }}>
                        +5%
                    </Typography>
                </Stack>
            </Paper>

            {/* Card 4: Traffic */}
            <Paper sx={{ minWidth: "333px", flexGrow: 1, p: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Stack sx={{ gap: 1 }}>
                    <TrafficIcon sx={{ fontSize: "23px", color: theme.palette.secondary.main }} />
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        1.325.134
                    </Typography>
                    <Typography variant='body2' sx={{ fontSize: "15px" }}>
                        Traffic Received
                    </Typography>
                </Stack>
                <Stack sx={{ gap: 1, alignItems: "center" }}>
                    <Box sx={{ height: "80px", width: "80px" }}> 
                        <ResponsivePie
                            data={data4} // <-- بيانات الكارت الرابع
                            margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
                            innerRadius={0.6}
                            padAngle={1}
                            cornerRadius={2}
                            colors={{ datum: 'data.color' }}
                            enableArcLinkLabels={false}
                            enableArcLabels={false}
                            isInteractive={true}
                        />
                    </Box>
                    <Typography variant='body2' sx={{ fontSize: "15px", fontWeight: "bold" }}>
                        +43%
                    </Typography>
                </Stack>
            </Paper>

        </Stack>
    )
}

export default Row1;