import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import { Button,useTheme,Typography } from '@mui/material';
import { useForm } from "react-hook-form"
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
const regEmail =
// eslint-disable-next-line no-useless-escape
/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@(([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3})|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const phoneRegExp = /^[0-9]+$/ ;
const currencies = [
  {
    value: 'Admin',
    label: 'Admin',
  },
  {
    value: 'Manger',
    label: 'Manger',
  },
  {
    value: 'User',
    label: 'User',
  },
  
];

const Profile = () => {
  const {
     
    register,
    handleSubmit,
    // eslint-disable-next-line no-unused-vars
    watch,
     
    formState: { errors },
  } = useForm()
  const onSubmit= () => {console.log("doneeeeeeeeeeeeeeeeeeeeeeeee")
    handleClick() 
  }


  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };
  const handleClose = (event, reason) => {
  if (reason === "clickaway") {
    return;
  }

  setOpen(false);
};
    const theme = useTheme()

  return (
    <Box
    onSubmit={handleSubmit(onSubmit)}
      component="form"
      sx={{display:"flex",
        flexDirection:"column",
      gap:2,  }}
      noValidate
      autoComplete="off"
    >
      <Box sx={{textAlign:"center"}} >
        <Typography sx={{ fontSize: "23px", color: theme.palette.secondary.main }}>
                                        Profile Form
                                      </Typography>
                                      <Typography sx={{marginBottom:"10px"}}>
                                        Welcom to your Profile Form
                                      </Typography>
      </Box>
      
      <Stack sx={{gap:3}} direction={"row"}>
        <TextField
         error={errors.firstName} 
         helperText="this field is required." 
        {...register("firstName", { required: true, minLength: 3 })}
        sx={{flex:1}} label="First-name" variant="filled" />

      <TextField 
      error={errors.lastName} 
         helperText="this field is required." 
        {...register("lastName", { required: true, minLength: 3 })}
      sx={{flex:1}} label="last-name" variant="filled" />
      </Stack>
      

      <TextField
      error={errors.Email} 
         helperText="please provide a valid email address" 
        {...register("Email", { required: true, pattern: regEmail  })}
      
      
      id="filled-basic" label="Email" variant="filled" />

      <TextField
      error={errors.ContactNumber} 
         helperText="please provide a valid phone Number" 
        {...register("ContactNumber", { required: true, pattern: phoneRegExp  })}
      id="filled-basic" label="ContactNumber" variant="filled" />

      <TextField id="filled-basic" label="Address 1" variant="filled" />
      <TextField id="filled-basic" label="Address 2" variant="filled" />

      <TextField
      variant="filled"
          id="outlined-select-currency"
          select
          label="role"
          defaultValue="User"
          
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Box sx=
        {{textAlign:"right"}}>
          <Button
          onClick={handleClick}
          type='submit' variant='contained'>
          Create New User 
        </Button>

        <Snackbar
        anchorOrigin={{ vertical:"top", horizontal:"right" }}
         open={open} autoHideDuration={3000} onClose={handleClose}>
  <Alert
    onClose={handleClose}
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    This is a success Alert inside a Snackbar!
  </Alert>
</Snackbar>
        </Box>


        
    </Box>
  )
}

export default Profile