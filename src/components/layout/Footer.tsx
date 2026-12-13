import { contactEmail } from "../../seo/site";
import { openConsentSettings } from "../../legal/ConsentBanner";
import { useSiteTranslation } from "../../i18n/useSiteTranslation";
import {
    Box,
    Container,
    Stack,
    Typography,
} from "@mui/material";
import { logoMedium, logoSmall as clinovaLogo } from "../../config/logo";
import { displayedReviews } from "../../config/clientReviews";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const services = [
    { label: "نظامنا", href: "#contact-system" },
    { label: "أعمالنا", href: "#case-studies" },
    { label: "آراء العملاء", href: "#reviews" },
].filter((link) => displayedReviews.length > 0 || link.href !== "#reviews");

const company = [
    { label: "من نحن", href: "#about" },
    { label: "تخصصاتنا", href: "#specialties" },
    { label: "لماذا نحن مميزون", href: "#reach" },
    { label: "احجز مكالمة", href: "#contact-cta" },
];

// On pages other than the home page, section links point back to the home page (linkBase="/ar").
function Footer({ linkBase = "" }: { linkBase?: string }) {
    const { direction, t, i18n } = useSiteTranslation();
    const language = i18n.resolvedLanguage ?? "ar";
    const withBase = (items: { label: string; href: string }[]) => items.map((item) => ({ ...item, href: `${linkBase}${item.href}` }));
    // The blog is linked only from here, not from the header menu.
    const companyLinks = [...withBase(company), { label: "المدونة", href: `/${language}/blog` }];
    const instagramUrl = i18n.resolvedLanguage === "tr"
        ? "https://www.instagram.com/clinova_tr/"
        : "https://www.instagram.com/clinova0/";

    return (
        <Box
            component="footer"
            sx={{
                position: "relative",

                pt: {
                    xs: 8,
                    md: 10,
                },

                pb: {
                    xs: 3,
                    md: 4,
                },

                background:
                    "radial-gradient(circle at 85% 0%, var(--clinova-rgba-142-168-232-0_055), transparent 30%), var(--clinova-color-0b111b)",

                borderTop:
                    "1px solid var(--clinova-rgba-142-168-232-0_08)",

                direction: direction,
            }}
        >
            <Container>
                {/* =====================================
                    MAIN FOOTER
                ====================================== */}

                <Box
                    className="footer-main"
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "1.6fr 1fr 1fr 1fr",
                        },

                        gap: {
                            xs: 5,
                            sm: 5,
                            md: 8,
                        },

                        pb: {
                            xs: 6,
                            md: 8,
                        },
                    }}
                >
                    {/* =================================
                        BRAND
                    ================================== */}

                    <Stack
                        className="footer-brand"
                        sx={{
                            alignItems: {
                                xs: "center",
                                md: "flex-start",
                            },

                            gap: 2.5,

                            textAlign: {
                                xs: "center",
                                md: "start",
                            },
                        }}
                    >
                        {/* Logo */}

                        <Stack
                            sx={{
                                flexDirection:
                                    "row",

                                alignItems:
                                    "center",

                                gap: 1.2,

                                direction: "ltr",
                            }}
                        >


 

                            {/* Logo Text */}

                            <Box
                                component="img"
                                src={clinovaLogo} style={{ filter: "var(--clinova-logo-filter)" }}
                                alt="Clinova Healthcare"
                                sx={{
                                    width: {
                                        xs: 150,
                                        md: 175,
                                    },

                                    height: "auto",

                                    objectFit: "contain",

                                    display: "block",
                                }}
                            />
                        </Stack>

                        {/* Description */}

                        <Typography
                            sx={{
                                maxWidth: 330,

                                fontFamily:
                                    "var(--clinova-font-family)",

                                fontSize:
                                    "0.82rem",

                                lineHeight:
                                    1.9,

                                color:
                                    "text.secondary",
                            }}
                        >
                            {t("شريكك لبناء حضور رقمي ونظام نمو متكامل للعيادات والمراكز الطبية.")}
                        </Typography>

                        {/* Social */}

                        <Stack
                            sx={{
                                flexDirection:
                                    "row",

                                alignItems:
                                    "center",

                                gap: 1,

                                direction:
                                    "ltr",
                            }}
                        >
                            <SocialButton href={instagramUrl} label="Instagram">
                                <InstagramIcon />
                            </SocialButton>

                            <SocialButton href="https://www.linkedin.com/in/3nkrch/" label="LinkedIn">
                                <LinkedInIcon />
                            </SocialButton>

                        </Stack>
                    </Stack>

                    {/* =================================
                        SERVICES
                    ================================== */}

                    <FooterColumn
                        title="الخدمات"
                        items={withBase(services)}
                    />

                    {/* =================================
                        COMPANY
                    ================================== */}

                    <FooterColumn
                        title="الشركة"
                        items={companyLinks}
                    />

                    {/* =================================
                        CONTACT
                    ================================== */}

                    <Stack
                        className="footer-contact"
                        sx={{
                            alignItems: {
                                xs: "center",
                                md: "flex-start",
                            },

                            gap: 2.5,

                            textAlign: {
                                xs: "center",
                                md: "start",
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily:
                                    "var(--clinova-font-family)",

                                fontSize:
                                    "0.72rem",

                                fontWeight: 500,

                                color:
                                    "var(--clinova-rgba-245-247-250-0_42)",
                            }}
                        >
                            {t("تواصل")}
                        </Typography>

                        <Typography
                            component="a"
                            className="footer-mail"
                            data-fx="spot"
                            href={`mailto:${contactEmail}`}
                            sx={{
                                fontFamily:
                                    '"Plus Jakarta Sans", sans-serif',

                                fontSize:
                                    "0.85rem",

                                color:
                                    "text.secondary",

                                textDecoration:
                                    "none",

                                direction:
                                    "ltr",

                                transition:
                                    "color 0.45s ease",

                                "&:hover": {
                                    color:
                                        "primary.main",
                                },
                            }}
                        >
                            clinova@novanoai.online
                        </Typography>
                    </Stack>
                </Box>

                {/* The logo again, huge and faint; the pointer lights it up (see motion.css). */}
                <Box component="img" src={logoMedium} alt="" aria-hidden="true" loading="lazy" className="clinova-mega" sx={{ maxWidth: 880, height: "auto" }} />

                {/* =====================================
                    BOTTOM
                ====================================== */}

                <Box
                    className="footer-bottom"
                    sx={{
                        pt: 2.5,

                        borderTop:
                            "1px solid var(--clinova-rgba-142-168-232-0_08)",

                        display: "flex",

                        alignItems:
                            "center",

                        justifyContent:
                            "space-between",

                        flexDirection: {
                            xs: "column",
                            sm: "row",
                        },

                        gap: 2,
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily:
                                '"Plus Jakarta Sans", sans-serif',

                            fontSize:
                                "0.62rem",

                            color:
                                "var(--clinova-rgba-245-247-250-0_3)",

                            direction:
                                "ltr",
                        }}
                    >
                        © {new Date().getFullYear()} Clinova.
                        {t("All rights reserved.")}
                    </Typography>

                    <Stack direction="row" className="footer-legal" sx={{ gap: 2, justifyContent: "center", fontSize: "0.72rem", "& a, & button": { color: "var(--clinova-rgba-245-247-250-0_42)", textDecoration: "none", font: "inherit", "&:hover": { color: "primary.light" } } }}>
                        <a href={`/${language}/about`}>{t("من نحن")}</a>
                        <a href={`/${language}/privacy`}>{t("سياسة الخصوصية")}</a>
                        <a href={`/${language}/delivery-returns`}>{t("شروط التسليم والإرجاع")}</a>
                        <a href={`/${language}/distance-sales`}>{t("اتفاقية البيع عن بُعد")}</a>
                        <a href={`/${language}/contact`}>{t("تواصل معنا")}</a>
                        <Box component="button" type="button" onClick={openConsentSettings} sx={{ p: 0, border: 0, background: "none", cursor: "pointer" }}>{t("إعدادات الكوكيز")}</Box>
                    </Stack>

                    <Box className="footer-payments" sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                        <Typography sx={{ fontSize: "0.62rem", color: "var(--clinova-rgba-245-247-250-0_42)" }}>{t("طرق الدفع الآمنة")}</Typography>
                        {/* Payment providers. The official iyzico band: "iyzico ile Öde" with Mastercard, Visa, American Express and Troy. Always on a white pill so it reads on dark and light themes. */}
                        <Box sx={{ bgcolor: "#fff", borderRadius: "12px", px: 1.75, py: 1, lineHeight: 0, boxShadow: "0 0 0 1px rgba(255,255,255,0.12)" }}>
                            <Box component="img" src="/payments/iyzico-band-colored.svg" alt="iyzico ile Öde — Mastercard, Visa, American Express, Troy" width={456} height={32} loading="lazy" sx={{ display: "block", width: { xs: 280, md: 360 }, maxWidth: "100%", height: "auto" }} />
                        </Box>
                        {/* Second provider: PayTR. Text mark until the official logo file from the PayTR merchant panel is added to /public/payments. */}
                        <Box aria-label="PayTR ile güvenli ödeme" sx={{ bgcolor: "#fff", borderRadius: "12px", px: 1.75, py: 0.75, display: "flex", alignItems: "center", gap: 1, boxShadow: "0 0 0 1px rgba(255,255,255,0.12)" }}>
                            <Box component="span" sx={{ fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em", color: "#1d4f91", lineHeight: 1 }}>PayTR</Box>
                            <Box component="span" sx={{ fontSize: "0.62rem", color: "#475569", lineHeight: 1 }}>ile güvenli ödeme</Box>
                        </Box>
                    </Box>

                    <Typography
                        sx={{
                            fontFamily:
                                "var(--clinova-font-family)",

                            fontSize:
                                "0.62rem",

                            color:
                                "var(--clinova-rgba-245-247-250-0_3)",
                        }}
                    >
                        {t("نصنع نموًا حقيقيًا للقطاع الطبي.")}
                        </Typography>
                </Box>
            </Container>
        </Box>
    );
}

/* =========================================
   FOOTER COLUMN
========================================= */

function FooterColumn({
    title,
    items,
}: {
    title: string;
    items: { label: string; href: string }[];
}) {
    const { t } = useSiteTranslation();

    return (
        <Stack
            className="footer-col"
            sx={{
                alignItems: {
                    xs: "center",
                    md: "flex-start",
                },

                gap: 2,

                textAlign: {
                    xs: "center",
                    md: "start",
                },
            }}
        >
            <Typography
                sx={{
                    fontFamily:
                        "var(--clinova-font-family)",

                    fontSize:
                        "0.72rem",

                    fontWeight: 500,

                    color:
                        "var(--clinova-rgba-245-247-250-0_42)",
                }}
            >
                {t(title)}
            </Typography>

            <Stack
                className="footer-links"
                sx={{
                    gap: 1.4,

                    alignItems: {
                        xs: "center",
                        md: "flex-start",
                    },
                }}
            >
                {items.map((item) => (
                    <Typography
                        key={item.href}
                        component="a"
                        className="footer-link"
                        data-fx="spot"
                        href={item.href}
                        sx={{
                            fontFamily:
                                "var(--clinova-font-family)",

                            fontSize:
                                "0.78rem",

                            color:
                                "text.secondary",

                            textDecoration:
                                "none",

                            transition:
                                "color 0.45s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",

                            "&:hover": {
                                color:
                                    "primary.main",

                                transform:
                                    "translateX(-3px)",
                            },
                        }}
                    >
                        {t(item.label)}
                    </Typography>
                ))}
            </Stack>
        </Stack>
    );
}

/* =========================================
   SOCIAL BUTTON
========================================= */

function SocialButton({
    children, href, label,
}: {
    children: React.ReactNode;
    href: string;
    label: string;
}) {
    return (
        <Box
            component="a"
            className="footer-social"
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
                width: 38,
                height: 38,

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                borderRadius: 2,

                border:
                    "1px solid var(--clinova-rgba-142-168-232-0_15)",

                backgroundColor:
                    "var(--clinova-rgba-142-168-232-0_025)",

                color:
                    "var(--clinova-rgba-245-247-250-0_5)",

                transition:
                    "color 0.45s ease, border-color 0.45s ease, background-color 0.45s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",

                "& svg": {
                    fontSize: 17,
                },

                "&:hover": {
                    color:
                        "primary.main",

                    borderColor:
                        "var(--clinova-rgba-142-168-232-0_4)",

                    backgroundColor:
                        "var(--clinova-rgba-142-168-232-0_07)",

                    transform:
                        "translateY(-2px)",
                },
            }}
        >
            {children}
        </Box>
    );
}

export default Footer;
