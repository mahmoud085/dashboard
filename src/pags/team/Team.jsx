import React from 'react'
import { DataGrid} from '@mui/x-data-grid';
import { rows} from './data';
import { useTheme } from '@mui/material/styles';
import { Box, Typography } from "@mui/material";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import SecurityIcon from '@mui/icons-material/Security';


const Team = () => {
  const theme = useTheme()
   const columns = [
  { 
    field: 'id',
    headerName: 'id',
    width: 33,
    align:"center",
    headerAlign:"center"
 },
  {
     field: 'name',
     headerName: 'name',
     flex:1,
     align:"center",
     headerAlign:"center"
    },
  {
     field: 'Email',
     headerName: 'Email',
     flex:1,
     align:"center",
     headerAlign:"center"
    },
  { 
    field: 'Age',
    headerName: 'Age',
    flex:1,
    align:"center",
    headerAlign:"center"
 },
  {
     field: 'Phone',
     headerName: 'Phone',
     flex:1,
     align:"center",
     headerAlign:"center"
     },
  { 
    field: 'Access',
    headerName: 'Access',
    
    align:"center",
    headerAlign:"center",
    renderCell: ({row: {Access}}) => {
        return(
          
            <Box sx={{
              p:"5px",
              width:"90px",
              borderRadius:"5px",
              textAlign:"center",
              display: "flex",
              justifyContent:"space-evenly",
              backgroundColor:Access === "Admin"? theme.palette.primary.dark :Access === "Maneger"? theme.palette.secondary.main : "#3da58a"}}>
                {Access === "Admin" && (<AdminPanelSettingsIcon fontSize='small'sx={{color:"#fff"}}/>)}
                { Access === "Maneger" && (<SecurityIcon fontSize='small' sx={{color:"#fff"}}/>)}
                { Access === "user" && (<LockOpenIcon fontSize='small' sx={{color:"#fff"}}/>)}
                 
                <Typography sx={{fontSize:"15px",color:"#fff"}} variant="body1"> {Access}</Typography>
            </Box>
        );
    }
 },
];
  return (
    
    <div>
      <Typography sx={{ fontSize: "23px", color: theme.palette.secondary.main }}>
                Manager Team
              </Typography>
              <Typography sx={{marginBottom:"10px"}}>
                Welcom to your Manager Team
              </Typography>
      <div style={{ height: 600, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} />
    </div>
        </div>
  )
}

export default Team;