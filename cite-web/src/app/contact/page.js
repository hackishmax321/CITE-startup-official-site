import Footer from "@/components/footers/Footer";
import TopNavigation from "@/components/navigations/TopNavigation";
import ContactPage from "@/components/pages/ContactPage";
import ContactInfo from "../ContactInfo";

export default function Page() {
  return (
    <>
    <TopNavigation />
    <ContactInfo />
    {/* <ContactPage /> */}

    <Footer />
    </>
  )
}