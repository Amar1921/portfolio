import {createSlice} from "@reduxjs/toolkit";

export const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isMobile: true,
    darkMode: localStorage.getItem('darkMode') !== 'light',
    sidebarOpen: true,
    activeTab: "documents",
      loadingGlobal: false,
      sidebarMinimized: false, // Nouvel état pour le mode réduit
      isModalManageCategoryOpen: false,
  },
  reducers: {
    setMobile: (state, action) => {
      state.isMobile = action.payload;
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
      localStorage.setItem('darkMode', action.payload ? 'dark' : 'light')
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
      setLoadingGlobal: (state, action) => {
            state.loadingGlobal = action.payload;
      },
      toggleSidebar: (state) => {
          state.sidebarOpen = !state.sidebarOpen;
          // Si on ouvre le sidebar, on s'assure qu'il n'est pas minimisé
          if (state.sidebarOpen) {
              state.sidebarMinimized = false;
          }
      },
      setSidebarOpen: (state, action) => {
          state.sidebarOpen = action.payload;
          // Si on ferme le sidebar, on désactive aussi le mode réduit
          if (!action.payload) {
              state.sidebarMinimized = false;
          }
      },
      toggleSidebarMinimized: (state) => {
          // On ne peut minimiser que si le sidebar est ouvert
          if (state.sidebarOpen) {
              state.sidebarMinimized = !state.sidebarMinimized;
          }
      },
  }
})
export const { setMobile,setLoadingGlobal,setActiveTab,toggleSidebar,setDarkMode } = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
