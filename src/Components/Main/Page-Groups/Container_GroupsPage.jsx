// Container_GroupsPage.jsx
import { connect } from "react-redux";
import GroupsPage from "./GroupsPage";
import { loadGroups, loadChildren } from "../../../Redux/groupsSlice";

const mapStateToProps = (state) => ({
  groups: state.groups.groups,
  children: state.groups.children,
  status: state.groups.status,
});

const mapDispatchToProps = {
  loadGroups,
  loadChildren,
};

export default connect(mapStateToProps, mapDispatchToProps)(GroupsPage);
