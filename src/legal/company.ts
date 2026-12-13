// The seller's identity, shown at the bottom of every legal page (About, Delivery & Returns, Distance Sales).
// Turkish payment providers (iyzico, PayTR) and the Distance Contracts Regulation expect the trade name, address and tax details
// to be visible. Fill the empty fields with the real registered details: a field left "" is simply not shown.
import { contactEmail, contactPhone, siteName, siteUrl } from "../seo/site";

export const company = {
    brand: siteName,
    /** Registered trade name, e.g. "Example Teknoloji Ltd. Şti." */
    legalName: "RBA GROUP TEKNOLOJİ İTHALAT İHRACAT VE TİCARET LİMİTED ŞİRKETİ",
    /** Registered address, one line. */
    address: "Yeşilkent Mah. 2011. Sk. H Blok, İç Kapı No: 204, Esenyurt / İstanbul",
    taxOffice: "Esenyurt",
    taxNumber: "7331430846",
    /** MERSIS number or trade registry number, if any. */
    registryNumber: "",
    email: contactEmail,
    phone: contactPhone,
    website: siteUrl,
};
