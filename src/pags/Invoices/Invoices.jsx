import React from 'react'
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Box, Typography,useTheme } from "@mui/material";
import { rows,columns} from './data';

const Invoices  = () => {
      const theme = useTheme()
  
  return (
    <div style={{ height: 650, width: '98%', mx:"auto" }}>
      <Typography sx={{ fontSize: "23px", color: theme.palette.secondary.main }}>
                                  Invoices Balances
                                </Typography>
                                <Typography sx={{marginBottom:"10px"}}>
                                  Welcom to your Invoices Balances
                                </Typography>
              <DataGrid
              checkboxSelection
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

export default Invoices 