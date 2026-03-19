
import React, { useEffect, useState } from "react";
import {
    AppBar,
    Button,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Slide,
    Toolbar,
    Typography,
    useMediaQuery,
    useScrollTrigger,
    useTheme,
} from "@mui/material";
import {
    Brightness4,
    Brightness7,
    Close as CloseIcon,
    ContactMail as ContactMailIcon,
    Home as HomeIcon,
    Menu as MenuIcon,
    School as SchoolIcon,
    Work as WorkIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { setDarkMode } from "@/redux/features/uiSlice.js";
import { Langue } from "@/ui/langue.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { scroller } from "react-scroll";
import { useTranslation } from "react-i18next";

function HideOnScroll({ children }) {
    const trigger = useScrollTrigger();
    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

export default function Navbar() {
    const dispatch = useDispatch();
    const { darkMode } = useSelector((state) => state.ui);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [mobileOpen, setMobileOpen] = useState(false);
    const [elevated, setElevated] = useState(false);
    const { t } = useTranslation();

    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    useEffect(() => {
        const handleScroll = () => {
            setElevated(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { key: "navbar.home", icon: <HomeIcon />, id: "home", slug: "home" },
        { key: "navbar.work", icon: <WorkIcon />, id: "work", slug: "work" },
        { key: "navbar.formations", icon: <SchoolIcon />, id: "formations", slug: "formations" },
        { key: "navbar.contact", icon: <ContactMailIcon />, id: "contact", slug: "contact" },
    ];

    const scrollOrNavigate = (text, id) => {
        const isOnHome = currentPath === "/";

        if (id === "formations") {
            navigate("/formations");
            return;
        }

        if (!isOnHome) {
            navigate("/");
            setTimeout(() => {
                scroller.scrollTo(id, {
                    duration: 600,
                    smooth: true,
                    offset: -70,
                });
            }, 300);
        } else {
            scroller.scrollTo(id, {
                duration: 600,
                smooth: true,
                offset: -70,
            });
        }
    };

    const isActive = (item) => {
        if (item.slug === "home" && (currentPath === "/")) return true;
        if (item.slug === "formations" && currentPath === "/formations") return true;
        return currentPath === `/${item.slug}`;
    };

    const drawer = (
        <List sx={{ width: 250 }}>
            {menuItems.map((item) => (
                <ListItem
                    button
                    key={item.key}
                    onClick={() => {
                        scrollOrNavigate(t(item.key), item.id);
                        setMobileOpen(false);
                    }}
                    selected={isActive(item)}
                    sx={{
                        transition: "background-color 0.3s",
                        '&.Mui-selected': {
                            backgroundColor: `${theme.palette.action.selected}`,
                        },
                    }}
                >
                    <ListItemIcon sx={{ color: isActive(item) ? theme.palette.primary.main : theme.palette.text.primary }}>
                        {item.icon}
                    </ListItemIcon>
                    <ListItemText
                        primary={t(item.key)}
                        primaryTypographyProps={{
                            fontWeight: isActive(item) ? "bold" : "normal",
                            color: isActive(item) ? theme.palette.primary.main : theme.palette.text.primary,
                        }}
                    />
                </ListItem>
            ))}
        </List>
    );

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleDarkModeToggle = () => {
        dispatch(setDarkMode(!darkMode));
    };

    return (
        <HideOnScroll>
            <AppBar
                position="sticky"
                elevation={elevated ? 4 : 0}
                sx={{
                    transition: "all 0.3s ease-in-out",
                    backgroundColor: elevated
                        ? theme.palette.background.paper
                        : theme.palette.mode === "dark"
                            ? "transparent"
                            : "#ffffffcc",
                    backdropFilter: elevated ? "blur(10px)" : "none",
                    color: theme.palette.text.primary,
                }}
            >
                <Toolbar>
                    {isMobile && (
                        <IconButton
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{
                                mr: 2,
                                color: theme.palette.text.primary,
                                transition: "transform 0.3s ease",
                                transform: mobileOpen ? "rotate(90deg)" : "rotate(0deg)",
                            }}
                        >
                            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
                        </IconButton>
                    )}

                    <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold", color: theme.palette.text.primary }}>
                        AMAR SYLL
                    </Typography>

                    {!isMobile &&
                        menuItems.map((item) => (
                            <Button
                                key={item.key}
                                startIcon={item.icon}
                                onClick={() => scrollOrNavigate(t(item.key), item.id)}
                                sx={{
                                    borderBottom: isActive(item)
                                        ? `2px solid ${theme.palette.primary.main}`
                                        : "2px solid transparent",
                                    fontWeight: isActive(item) ? "bold" : "normal",
                                    color: isActive(item) ? theme.palette.primary.main : theme.palette.text.primary,
                                    mx: 1,
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        borderBottom: `2px solid ${theme.palette.primary.light}`,
                                    },
                                }}
                            >
                                {t(item.key)}
                            </Button>
                        ))}

                    <IconButton onClick={handleDarkModeToggle} sx={{ color: theme.palette.text.primary }}>
                        {darkMode ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>

                    <Langue />
                </Toolbar>

                <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
                    {drawer}
                </Drawer>
            </AppBar>
        </HideOnScroll>
    );
}
