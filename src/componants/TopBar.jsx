import React from 'react'
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import InputBase from '@mui/material/InputBase';
import MuiAppBar from '@mui/material/AppBar';
import { styled, alpha, useTheme} from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import NightsStayIcon from '@mui/icons-material/NightsStay';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

// 🚀 استقبلنا الـ mode والـ toggleTheme هنا جوه الـ Component
// eslint-disable-next-line no-unused-vars
const TopBar = ({ open, handleDrawerOpen, mode, toggleTheme }) => {
  const Theme = useTheme()
  
  return (
    <div>
      <AppBar position="fixed" open={open} display="flex">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              { marginRight: 5 },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />
          </IconButton>
          
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>

          <Box sx={{ flexGrow: 1 }}></Box>

          <Stack direction={"row"}>
            {/* 🚀 الـ زرار التفاعلي مع الـ onClick الحقيقية للتبديل */}
            {Theme.palette.mode === "light" ? (
              <IconButton color='inherit' onClick={toggleTheme}>
                <NightsStayIcon />
              </IconButton>
            ) : (
              <IconButton color='inherit' onClick={toggleTheme}>
                <WbSunnyOutlinedIcon sx={{ color: '#ffb300' }} />
              </IconButton>
            )} 

            <IconButton color='inherit'>
              <Person2OutlinedIcon />
            </IconButton>
            <IconButton color='inherit'>
              <NotificationsActiveIcon />
            </IconButton>
            <IconButton color='inherit'>
              <SettingsIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default TopBar