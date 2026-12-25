import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AdminAuthProvider } from "./admin/AuthContext";
import ProtectedRoute from "./admin/ProtectedRoute";
import AdminLogin from "./admin/AdminLogin";
import PagesList from "./admin/PagesList";
import PageEditor from "./admin/PageEditor";
import UsersPanel from "./admin/UsersPanel";
import DynamicPage from "./components/pages/cms/DynamicPage";
import PagesIndex from "./components/pages/cms/PagesIndex";
import Dashboard from "./components/pages/Dashboard";
import ProductDetail from "./components/pages/Products";
import Home from "./components/pages/Home";
import Footer from "./components/Footer";
import AboutUsMain from "./components/pages/abouts/AboutUsMain";
import Carburetor from "./components/pages/product/Carburetor";
import FuelManagement from "./components/pages/product/FuelManagement";
import FuelPumps from "./components/pages/product/FuelPumps";
import PaccoManufacturing from "./components/pages/PaccoManufacturing copy";
import ScrollToTop from "./components/ScrollToTop";
import RndMain from "./components/pages/rnd/RndMain";
import MMMain from "./MMGP-35Y/MMMain";
import SashMain from "./sash/SashMain";
import MarutiiMain from "./marutiii/MarutiiMain";
import MMMMain from "./MM-3720-G/MMMMain";
import Worldpac from "./worldpac/Wordpac";
import MM3711 from "./mm3711g/MM3711";
import MM371 from "./mm3711/MM371";
import CctMain from "./cct/CctMain";

import TwoWheeler from "./components/pages/twowheeler/TwoWheeler";
import FourWheeler from "./components/pages/fourwheeler/FourMain";

import ThreeWheeler from "./components/pages/threewheeler.jsx/ThreeWheeler";
import CarMain from "./components/pages/car/CarMain";
import FuelMain from "./components/pages/fuelmanagement/FuelMain";
import ContactPage from "./components/contact/ContactPage";
import Carburetorrebuild from "./components/pages/product/Carburetorrebuild";
import Sediment from "./components/pages/product/Sediment";

import MarvelMain from "./marvel/MarvelMain";

import WhatsEnqury from "./components/WhatsEnqury";
import Machnical from "./components/pages/product/Machnical";
import Electronical from "./components/pages/product/Electronical";
import Bajajpertrol from "./components/pages/threewheeler.jsx/Bajajpetrol";
import BajajAutorickshaws from "./components/pages/threewheeler.jsx/BajajAutorickshaws";
import Bodyregulator from "./components/pages/product/Bodyregulator";
import Plunger from "./components/pages/product/Plunger";
import Throttle from "./components/pages/product/Throttle";
import Autorickshaws from "./components/pages/threewheeler.jsx/Autorickshawss";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  // The admin section has its own layout (see AdminLayout) and doesn't need
  // the public site's nav, WhatsApp button or footer. The auth check (a
  // request to /api/auth/me) only runs for admin routes, so it isn't an
  // extra request on every public page view.
  if (isAdminRoute) {
    return (
      <AdminAuthProvider>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <PagesList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/pages/new"
            element={
              <ProtectedRoute>
                <PageEditor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/pages/:id/edit"
            element={
              <ProtectedRoute>
                <PageEditor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute>
                <UsersPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AdminAuthProvider>
    );
  }

  return (
    <div>
      <Navbar />
      <WhatsEnqury />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pages" element={<PagesIndex />} />
        <Route path="/pages/:slug" element={<DynamicPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/about" element={<AboutUsMain />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/products/carburetors" element={<Carburetor />} />
        <Route
          path="/carburetors/two-wheeler-carburetors"
          element={<TwoWheeler />}
        />
        <Route
          path="/carburetors/four-wheeler-carburetors"
          element={<FourWheeler />}
        />
        <Route
          path="/three-wheeler/bajajautorickshaws(Petrol/CNG)"
          element={<Bajajpertrol />}
        />
        <Route
          path="/three-wheeler/bajajautorickshaws(LPG)"
          element={<BajajAutorickshaws />}
        />
        <Route
          path="/three-wheeler/tvs-autorickshaws"
          element={<Autorickshaws />}
        />
        <Route
          path="/products/body-regulator-assembly"
          element={<Bodyregulator />}
        />
        <Route
          path="/products/fuel-management/throttlebody"
          element={<Throttle />}
        />
        <Route path="/plunger-diaphragm" element={<Plunger />} />
        <Route path="/fuel-pumps-1" element={<Machnical />} />
        <Route path="/carburetorsrebuildkit/export" element={<CctMain />} />
        <Route path="/carburetorsrebuildkit/cct" element={<CctMain />} />
        <Route path="/electronic-pump" element={<Electronical />} />
        <Route
          path="/carburetors/three-wheeler-carburetors"
          element={<ThreeWheeler />}
        />
        <Route
          path="/products/carburetorsrebuildkit"
          element={<Carburetorrebuild />}
        />
        <Route path="/products/sedimentbowls" element={<Sediment />} />

        <Route
          path="/carburetors/car-stationary-engine-carburetors"
          element={<CarMain />}
        />
        <Route path="/carburetors/marvel-apa" element={<MarvelMain />} />
        <Route path="/carburetors/mm3711g" element={<MM3711 />} />
        <Route path="/carburetors/mm3711" element={<MM371 />} />
        <Route path="/products/fuel-management" element={<FuelManagement />} />
        <Route path="/carburetors/cct" element={<CctMain />} />
        <Route path="/carburetors/sash-auto" element={<SashMain />} />
        <Route path="/carburetors/world-pac" element={<CctMain />} />
        <Route path="/carburetors/mm-3720-g" element={<MMMMain />} />
        <Route
          path="/carburetors/maruti-car-carburetor-rebuild-kit"
          element={<MarutiiMain />}
        />
        <Route path="/carburetors/mmgp-35y" element={<MMMain />} />
        <Route
          path="/fuel-management-systems/electronic-fuel-injection"
          element={<FuelMain />}
        />
        <Route path="/products/fuel-pumps" element={<FuelPumps />} />
        <Route path="/manufacturing" element={<PaccoManufacturing />} />
        <Route path="/rnd" element={<RndMain />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
