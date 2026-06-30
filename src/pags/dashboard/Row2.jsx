import { Paper, Stack, Box, Typography, useTheme } from '@mui/material'
import React from 'react'
import Line from '../Line/Line'
import { GridDownloadIcon } from '@mui/x-data-grid'

const Row2 = () => {
    const theme = useTheme()

    // داتا وهمية مطابقة تماماً للصورة اللي أنت باعتها
    const transactions = [
        { id: "01e4dsaewf", user: "johndoe", date: "2021-09-01", cost: "$43.91" },
        { id: "0315dsaaef", user: "jackdower", date: "2022-04-01", cost: "$133.45" },
        { id: "01e4dsaef", user: "aberdohnny", date: "2021-09-01", cost: "$100.95" },
        { id: "51034szvfew", user: "goodmanave", date: "2022-11-05", cost: "$900.95" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$100.91" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$200.41" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$300.98" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$400.99" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$500.97" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$600.96" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$700.95" },
        { id: "01e4dsaewf2", user: "johndoe", date: "2021-09-01", cost: "$800.94" },
    ];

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
            
            {/* الكارد الأول: الـ Line Chart */}
            <Paper sx={{ 
                flexGrow: 1, 
                flexBasis: { xs: "100%", lg: "68%" }, 
                p: { xs: 3, lg: 2 }, 
                display: "flex",
                flexDirection: "column",
                height: { xs: "auto", lg: "800px" },
                minWidth: 0,
                overflow: "hidden"
            }}>
                <Stack 
                    direction={"row"} 
                    sx={{ 
                        flexWrap: "wrap", 
                        justifyContent: "space-between", 
                        alignItems: "center",
                        mb: 3 
                    }} 
                >
                    <Box>
                        <Typography 
                            sx={{ color: theme.palette.secondary.main, fontSize: { xs: "1.3rem", lg: "1.25rem" } }} 
                            variant='h6'
                            fontWeight="bold"
                        >
                            Revenue Generated 
                        </Typography>
                        <Typography variant='h5' fontWeight="bold" sx={{ mt: 0.5, fontSize: { xs: "1.7rem", lg: "1.5rem" } }}>
                            $59,032,403
                        </Typography>
                    </Box>
                    
                    <Box sx={{ color: theme.palette.secondary.main, mr: 1 }}>
                        <GridDownloadIcon sx={{ fontSize: { xs: "30px", lg: "24px" } }} />
                    </Box>
                </Stack>

                <Box sx={{ height: { xs: "700px", lg: "650px" }, width: "100%", position: "relative" }}>
                    <Line />
                </Box>
            </Paper>

            {/* الكارد الثاني: Recent Transactions بعد دمج التصميم وإصلاح الأقواس */}
            <Paper sx={{ 
                flexGrow: 1, 
                flexBasis: { xs: "100%", lg: "30%" }, 
                p: { xs: 3, lg: 2 }, 
                display: "flex",
                flexDirection: "column",
                height: "800px" // كارد الترانزاكشنز دايماً ثابت علشان يعمل سكرول جواه
            }}>
                <Typography
                    sx={{ color: theme.palette.secondary.main, mb: 2, fontSize: { xs: "1.3rem", lg: "1.25rem" } }}
                    fontWeight="bold" 
                    variant='h6'
                >
                    Recent Transactions
                </Typography>
                
                {/* الـ Box اللي جواه التصميم والـ Loop وعملنا فيه الـ Scroll */}
                <Box sx={{ flexGrow: 1, overflowY: "auto", pr: 0.5 }}>
                    {transactions.map((tx, index) => (
                        <Box 
                            key={index}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                p: 1.5,
                                mb: 1,
                                borderBottom: `2px solid ${theme.palette.background.default}`,
                                bgcolor: theme.palette.background.paper,
                                borderRadius: "4px"
                            }}
                        >
                            {/* الجزء الأول: الـ ID والاسم */}
                            <Box>
                                <Typography variant="body1" fontWeight="bold" sx={{ color: theme.palette.secondary.main, fontSize: "0.95rem" }}>
                                    {tx.id}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {tx.user}
                                </Typography>
                            </Box>

                            {/* الجزء الثاني: التاريخ */}
                            <Typography variant="body2" color="text.primary">
                                {tx.date}
                            </Typography>

                            {/* الجزء الثالث: السعر واخد زرار أحمر/برتقالي مطاطي زي صورتك */}
                            <Box 
                                sx={{
                                    p: "5px 10px",
                                    bgcolor: "#e04f33", // لون الـ Cost المتناسق مع صورتك
                                    color: "#fff",
                                    borderRadius: "15px",
                                    fontWeight: "bold",
                                    fontSize: "0.9rem"
                                }}
                            >
                                {tx.cost}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Paper>

        </Stack>
    )
}

export default Row2