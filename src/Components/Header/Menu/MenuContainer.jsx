//MenuContainer.jsx
import { Menu } from "./Menu";
import { connect } from "react-redux";

const mapStateToProps = (state) => {
  return {
    menuTitles: state.header.menuTitles,
    isToggle: state.header.burgerMenuButtonToggle,
    links: state.commonSate.pages.links,
    groupLinks: state.header.groupLinks,
  };
};

const MenuContainer = connect(mapStateToProps, null)(Menu);

export default MenuContainer;
