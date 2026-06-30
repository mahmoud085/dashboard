import React from 'react'
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Typography,useTheme } from "@mui/material";
import { rows,columns} from './data';

const Contacts = () => {
    const theme = useTheme()
  
  return (
    
          <div style={{ height: 650, width: '98%', mx:"auto" }}>
            <Typography sx={{ fontSize: "23px", color: theme.palette.secondary.main }}>
                            Contacts Information
                          </Typography>
                          <Typography sx={{marginBottom:"10px"}}>
                            Welcom to your Contacts Information
                          </Typography>
          <DataGrid
  rows={rows}
  columns={columns}
  slots={{
    toolbar: GridToolbar,
  }}
  showToolbar
/>
        </div>
            
  )
}

export default Contacts