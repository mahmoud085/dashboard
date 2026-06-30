import React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import ReceiptOutlinedIcon from '@mui/icons-material/ReceiptOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import PieChartOutlineOutlinedIcon from '@mui/icons-material/PieChartOutlineOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { useNavigate } from "react-router-dom";
const drawerWidth = 240;

// قمنا بنقل التعريف هنا وأضفنا export
// eslint-disable-next-line react-refresh/only-export-components
export const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

const Array1 = [
  {text:"Dashboard", icon:<HomeOutlinedIcon/>,path:"/"},
  {text:"Manager Team", icon:<PeopleAltOutlinedIcon/>,path:"/Team"},
  {text:"Contacts Information", icon:<ContactsOutlinedIcon/>,path:"/Contacts"},
  {text:"Invoices Balances", icon:<ReceiptOutlinedIcon/>,path:"/Invoices"}
]
const Array2 = [
  {text:"Profile Form", icon:<Person2OutlinedIcon/>,path:"/Profile"},
  {text:"Calendar", icon:<CalendarTodayOutlinedIcon/>,path:"/Calendar"},
  {text:"FAQ page", icon:<HelpOutlineOutlinedIcon/>,path:"/FAQ"},
]
const Array3 = [
  {text:"Bar chart", icon:<BarChartOutlinedIcon/>,path:"/Bar"},
  {text:"Pie chart", icon:<PieChartOutlineOutlinedIcon/>,path:"/Pie"},
  {text:"Line chart", icon:<TimelineOutlinedIcon/>,path:"/Line"},
  {text:"Geography chart", icon:<MapOutlinedIcon/>,path:"/Geography"},

]




const SidBar = ({ open, handleDrawerClose }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  return (
    <Drawer variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton sx={{textAlign:"center"}} onClick={handleDrawerClose}>  Mahmoud Reda
          {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
      <Divider />



      <Avatar 
      sx={{mx: "auto",
      width:open ? 88 : 44,
      height:open ? 88 : 44,
      my:1,border:"2px solid grey",
      transition:"0,5s"}}
       alt="Remy Sharp" src="/photo_2026-03-24_13-30-43.jpg" />
      <Typography align='center'sx={{fontSize:open ? 18 : 0,transition:"0.5s"}} >Mahmoud reda</Typography>
      <Typography align='center'sx={{fontSize:open ? 15 : 0,transition:"0.5s",
        color:theme.palette.info.main}} >Admin</Typography>

      <Divider />
      <List>
        {Array1.map((item) => (
          <ListItem key={item.text} disablePadding 
          sx={{ display: 'block' ,
            bgcolor: location.pathname === item.path?  "gray":null
          }}>
            <ListItemButton 
            onClick={() => {
              navigate(item.path) 
            }}
            sx={{ minHeight: 48, justifyContent: open ? 'initial' : 'center', px: 2.5 }}>
              <ListItemIcon sx={{ minWidth: 0, mr: open ? 3 : 'auto', justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {Array2.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
            onClick={() => {
              navigate(item.path) 
            }}
            sx={{ minHeight: 48, justifyContent: open ? 'initial' : 'center', px: 2.5 }}>
              <ListItemIcon sx={{ minWidth: 0, mr: open ? 3 : 'auto', justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {Array3.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
            onClick={() => {
              navigate(item.path) 
            }}
            sx={{ minHeight: 48, justifyContent: open ? 'initial' : 'center', px: 2.5 }}>
              <ListItemIcon sx={{ minWidth: 0, mr: open ? 3 : 'auto', justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
    </Drawer>
  );
};

export default SidBar;