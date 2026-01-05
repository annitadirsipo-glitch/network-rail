import addendums from "../../assets/icons/Addendums-icon.svg";
import emergencyCharges from "../../assets/icons/Emergency-icon.svg";
import assetInfo from "../../assets/icons/Asset-info-icon.svg";
import building from "../../assets/icons/building.svg";
import capitalIcon from "../../assets/icons/capital-icon.svg";
import assetIcon from "../../assets/icons/Asset-icon.svg";
import sinIcon from "../../assets/icons/SIN-icon.svg";

export const categoryList = [
    {
        categoryName: "Addendums",
        imgSrc: addendums,
        linkTo: "/category/addendums",
    },
    {
        categoryName: "Emergency Charges",
        imgSrc: emergencyCharges,
        linkTo: "/category/emergency-changes",
    },
    {
        categoryName: "Special Inspection Notices(SIN)",
        imgSrc: sinIcon,
        linkTo: "/category/special-inspection-notices",
    },
    {
        categoryName: "Asset Data Governance",
        imgSrc: assetIcon,
        linkTo: "/category/asset-data-governance",
    },
    {
        categoryName: "Asset Information",
        imgSrc: assetInfo,
        linkTo: "/category/asset-information",
    },
    {
        categoryName: "Buildings and Civils Engineering",
        imgSrc: building,
        linkTo: "/category/buildings-and-civils-engineering",
    },
    {
        categoryName: "Capital Investment",
        imgSrc: capitalIcon,
        linkTo: "/category/capital-investment",
    },
];