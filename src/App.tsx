/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ProjectListPage } from './pages/ProjectListPage';
import { ProjectRegistrationPage } from './pages/ProjectRegistrationPage';
import { ProjectEditPage } from './pages/ProjectEditPage';
import { ArchitecturalProjectListPage } from './pages/ArchitecturalProjectListPage';
import { ArchitecturalProjectFormPage } from './pages/ArchitecturalProjectFormPage';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { CatalogsPage } from './pages/CatalogsPage';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { AlertProvider } from './components/AlertProvider';
import { ArchitectureDashboardPage } from './pages/ArchitectureDashboardPage';
import { StudentRecordListPage } from './pages/StudentRecordListPage';
import { StudentRecordFormPage } from './pages/StudentRecordFormPage';
import { ImportacionesLaraListPage } from './pages/ImportacionesLaraListPage';
import { ImportacionesLaraFormPage } from './pages/ImportacionesLaraFormPage';
import { InventarioLaraPage } from './pages/InventarioLaraPage';
import { BankStatementConverterPage } from './pages/BankStatementConverterPage';
import { BankReconciliationPage } from './pages/BankReconciliationPage';
import { NotaryFormatsPage } from './pages/NotaryFormatsPage';
import { NotarySearchOfficePage } from './pages/NotarySearchOfficePage';
import { NotaryDocumentsPage } from './pages/NotaryDocumentsPage';
import { NotaryUserPage } from './pages/NotaryUserPage';
import { NotaryCasesPage } from './pages/NotaryCasesPage';
import { NotaryCaseFormPage } from './pages/NotaryCaseFormPage';
import { NotaryCaseDetailPage } from './pages/NotaryCaseDetailPage';
import { NotaryCalendarPage } from './pages/NotaryCalendarPage';
import { NotarySuccessionsPage } from './pages/NotarySuccessionsPage';
import { NotarySuccessionDetailPage } from './pages/NotarySuccessionDetailPage';
import { NotaryDocumentInboxPage } from './pages/NotaryDocumentInboxPage';
import { NotaryPublicRegistrySearchPage } from './pages/NotaryPublicRegistrySearchPage';
import { IsabiPage } from './pages/IsabiPage';
import { ReceiptVerificationPage } from './pages/ReceiptVerificationPage';

function AppShell() {
  return <AppLayout><Outlet /></AppLayout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AlertProvider><AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/verificar-recibo/:codigo" element={<ReceiptVerificationPage />} />
          <Route path="/ficha-publica" element={<StudentRecordFormPage publicMode />} />
          <Route path="/fichas/nueva" element={<StudentRecordFormPage publicMode />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/listado" element={<ProjectListPage />} />
                <Route path="/registro" element={<ProjectRegistrationPage />} />
                <Route path="/editar/:id" element={<ProjectEditPage />} />
                <Route path="/bancos/convertir" element={<BankStatementConverterPage />} />
                <Route path="/bancos/conciliar" element={<BankReconciliationPage />} />
                <Route path="/notaria/usuario" element={<NotaryUserPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['admin', 'notaria']} />}>
                <Route path="/notaria" element={<NotaryFormatsPage />} />
                <Route path="/notaria/busqueda-radicacion" element={<NotarySearchOfficePage />} />
                <Route path="/notaria/busqueda-registro-publico" element={<NotaryPublicRegistrySearchPage />} />
                <Route path="/notaria/documentos" element={<NotaryDocumentsPage />} />
                <Route path="/notaria/expedientes" element={<NotaryCasesPage />} />
                <Route path="/notaria/expedientes/nuevo" element={<NotaryCaseFormPage />} />
                <Route path="/notaria/expedientes/:id" element={<NotaryCaseDetailPage />} />
                <Route path="/notaria/calendario" element={<NotaryCalendarPage />} />
                <Route path="/notaria/sucesiones" element={<NotarySuccessionsPage />} />
                <Route path="/notaria/sucesiones/:id" element={<NotarySuccessionDetailPage />} />
                <Route path="/notaria/recepcion" element={<NotaryDocumentInboxPage />} />
                <Route path="/notaria/isabi" element={<IsabiPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['admin', 'importaciones_lara']} />}>
                <Route path="/importaciones-lara" element={<ImportacionesLaraListPage />} />
                <Route path="/importaciones-lara/nuevo" element={<ImportacionesLaraFormPage />} />
                <Route path="/importaciones-lara/editar/:id" element={<ImportacionesLaraFormPage />} />
                <Route path="/importaciones-lara/inventario" element={<InventarioLaraPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['admin', 'fichas']} />}>
                <Route path="/fichas" element={<StudentRecordListPage />} />
                <Route path="/fichas/nueva-interna" element={<StudentRecordFormPage />} />
                <Route path="/fichas/editar/:id" element={<StudentRecordFormPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['admin', 'arquitectura']} />}>
                <Route path="/arquitectura/resumen" element={<ArchitectureDashboardPage />} />
                <Route path="/arquitectura" element={<ArchitecturalProjectListPage />} />
                <Route path="/arquitectura/nuevo" element={<ArchitecturalProjectFormPage />} />
                <Route path="/arquitectura/editar/:id" element={<ArchitecturalProjectFormPage />} />
                <Route path="/catalogos" element={<CatalogsPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['cliente']} />}>
                <Route path="/cliente" element={<ClientPortalPage />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </AuthProvider></AlertProvider>
    </BrowserRouter>
  );
}
