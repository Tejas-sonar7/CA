export type ServiceType = {
id: string;
category: string;
title: string;
shortDesc: string;
longDesc: string;
icon: string;
};


export const services: ServiceType[] = [
{
id: "gst-registration",
category: "GST Services",
title: "GST Registration",
shortDesc: "Complete GST registration for businesses & startups.",
longDesc:
"We handle end-to-end GST registration, documentation, and approval. Our team guides you through the process with minimal paperwork and quick turnaround.",
icon: "FileCheck",
},
{
id: "gst-filing",
category: "GST Services",
title: "GST Return Filing",
shortDesc: "Monthly & quarterly GST return filing for businesses.",
longDesc:
"Accurate GSTR-1 and GSTR-3B preparation, reconciliation and filing. We ensure compliance and help reduce litigation risk.",
icon: "ClipboardList",
},
{
id: "itr-filing",
category: "Income Tax Services",
title: "Income Tax Return Filing",
shortDesc: "Accurate ITR filing with tax planning guidance.",
longDesc:
"We file returns for individuals, HUFs, firms and companies. Our tax planning helps you minimize liabilities legally and effectively.",
icon: "Receipt",
},
{
id: "company-registration",
category: "Business Registration",
title: "Company Registration (Pvt Ltd)",
shortDesc: "Start your Private Limited Company legally.",
longDesc:
"Complete incorporation support including DIN, DSC, MoA, AoA, PAN, TAN and post incorporation compliance guidance.",
icon: "Building2",
},
{
id: "accounting-bookkeeping",
category: "Accounting",
title: "Accounting & Bookkeeping",
shortDesc: "Monthly accounting, payroll and MIS reports.",
longDesc:
"We manage day-to-day bookkeeping, payroll processing, TDS compliance, and prepare management reports to help you run your business.",
icon: "Notebook",
},
];