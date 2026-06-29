//header-toolkitSlice.js
import { createSlice } from "@reduxjs/toolkit";

const headerSlice = createSlice({
  name: "headerSliceName",
  initialState: {
    headerLinks: ["home", "aboutUs", "contact", "blog"],
    menuTitles: ["home", "about us", "groups", "contact", "blog"],
    groupLinks: [
      { title: "Молодша група", slug: "little" }, // було junior → стало little
      { title: "Середня група", slug: "middle" },
      { title: "Старша група", slug: "big" },
    ],
    burgerMenuButtonToggle: false,
  },
  reducers: {
    showMenuTitlesAC(state) {
      state.burgerMenuButtonToggle = !state.burgerMenuButtonToggle;
    },
  },
});

export const { showMenuTitlesAC } = headerSlice.actions;
export default headerSlice.reducer;
