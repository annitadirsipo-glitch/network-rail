

import buildingsIcon from "../../assets/icons/building.svg";
import addendumsIcon from "../../assets/images/Addendums.svg";
import emergencyIcon from "../../assets/images/Emergency.svg";
import dataGovIcon from "../../assets/images/Asset Data.svg";
import assetInfoIcon from "../../assets/images/Asset Information.svg";
import capitalIcon from "../../assets/images/Capital.svg";
import companyStandardsIcon from "../../assets/images/Company Standards and Controls Group.svg";

console.log("✅ SideBarData.js LOADED");



export const sidebarItems = [
  { label: "Buildings and Civils Engineering", icon: buildingsIcon, path: "/category/buildings-and-civils-engineering" },
  { label: "Addendums", icon: addendumsIcon, path: "/category/addendums" },
  { label: "Emergency Changes", icon: emergencyIcon, path: "/category/emergency-changes" },
  { label: "Asset Data Governance", icon: dataGovIcon, path: "/category/asset-data-governance" },
  { label: "Asset Information", icon: assetInfoIcon, path: "/category/asset-information" },
  { label: "Capital Investment", icon: capitalIcon, path: "/category/capital-investment" },
  { label: "Company Standards and Controls Group", icon: companyStandardsIcon, path: "/category/company-standards-and-controls-group" },
];

