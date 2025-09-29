"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useUsuarios } from "@/hooks/useUsuarios"
import { VerUsuario } from "@/components/admin/VerUsuario_v2"
import { EditarUsuario } from "@/components/admin/EditarUsuario_v2"
import { EliminarUsuario } from "@/components/admin/EliminarUsuario_v2"
import { CrearUsuario } from "@/components/admin/CrearUsuario_v3"
import {
  Search,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  Users,
  RefreshCw,
} from "lucide-react"

export function UsuariosManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [verModalOpen, setVerModalOpen] = useState(false)
  const [editarModalOpen, setEditarModalOpen] = useState(false)
  const [eliminarModalOpen, setEliminarModalOpen] = useState(false)
  const [crearModalOpen, setCrearModalOpen] = useState(false)
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<number | null>(null)

  const {
    usuarios,
    roles,
    loading,
    error,
    totalPages,
    currentPage,
    totalCount,
    filters,
    setFilters,
    refetch,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    cambiarEstadoUsuario,
    verUsuario,
    editarUsuario,
    transferirPropiedad
  } = useUsuarios();

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setFilters({
      ...filters,
      search: term,
      page: 1
    });
  };

  const handlePageChange = (page: number) => {
    setFilters({
      ...filters,
      page
    });
  };

  const formatNombreCompleto = (usuario: any) => {
    if (usuario.persona?.nombre_completo) return usuario.persona.nombre_completo;
    if (usuario.nombres || usuario.apellidos) return `${usuario.nombres || ''} ${usuario.apellidos || ''}`.trim();
    if (usuario.persona?.nombre || usuario.persona?.apellido) return `${usuario.persona.nombre || ''} ${usuario.persona.apellido || ''}`.trim();
    return 'Sin nombre';
  };

  const getRolPrincipal = (usuario: any) => {
    if (!usuario.roles || usuario.roles.length === 0) return 'Sin rol';
    return usuario.roles[0].nombre;
  };

  const formatFecha = (fecha: string) => {
    if (!fecha) return 'N/A';
    return new Date(fecha).toLocaleDateString('es-ES');
  };

  const getInitials = (usuario: any) => {
    const nombre = formatNombreCompleto(usuario);
    return nombre.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'US';
  };

  const handleVerUsuario = (id: number) => {
    setUsuarioSeleccionado(id)
    setVerModalOpen(true)
  }

  const handleEditarUsuario = (id: number) => {
    setUsuarioSeleccionado(id)
    setEditarModalOpen(true)
  }

  const handleEliminarUsuario = (id: number) => {
    setUsuarioSeleccionado(id)
    setEliminarModalOpen(true)
  }

  const handleCrearUsuario = () => {
    setCrearModalOpen(true)
  }

  const obtenerColorEstado = (estado: string) => {
    switch (estado?.toUpperCase()) {
      case 'ACTIVO':
        return 'border-green-500 text-green-600'
      case 'INACTIVO':
        return 'border-red-500 text-red-600'
      case 'PENDIENTE':
        return 'border-yellow-400 text-yellow-500'
      default:
        return 'border-gray-400 text-gray-500'
    }
  }

  const obtenerColorRol = (rol: string) => {
    switch (rol?.toLowerCase()) {
      case 'propietario':
        return 'border-blue-500 text-blue-600'
      case 'inquilino':
        return 'border-purple-500 text-purple-600'
      case 'administrador':
        return 'border-orange-400 text-orange-500'
      case 'usuario':
        return 'border-gray-400 text-gray-500'
      default:
        return 'border-gray-400 text-gray-500'
    }
  }

  // Loader
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white">
        <div className="backdrop-blur bg-white/80 shadow-lg rounded-xl px-8 py-6 flex flex-col items-center">
          <Users className="w-12 h-12 text-[#0F6CBC] mb-2" />
          <h1 className="text-3xl font-bold text-[#0F6CBC] mb-2">Usuarios</h1>
          <p className="text-gray-500 text-lg mb-4">Cargando usuarios...</p>
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#0F6CBC] mb-2"></div>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white">
        <div className="backdrop-blur bg-white/80 shadow-lg rounded-xl px-8 py-6 flex flex-col items-center">
          <Users className="w-12 h-12 text-red-400 mb-2" />
          <h1 className="text-3xl font-bold text-red-500 mb-2">Usuarios</h1>
          <p className="text-gray-500 text-lg mb-4">Error al cargar usuarios</p>
          <p className="text-red-400 mb-4">{error}</p>
          <Button onClick={refetch} className="bg-red-500 text-white rounded-full px-6 py-2 hover:bg-red-600 transition">
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gray-50 font-sans">
    {/* Header */}
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur shadow-md mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-8 py-6 gap-4 md:gap-0">
        <div className="flex items-center gap-4">
          <Users className="w-10 h-10 text-[#0F6CBC] drop-shadow" />
          <div>
            <h1 className="text-3xl font-extrabold text-[#0F6CBC] tracking-tight">Gestión de Usuarios</h1>
            <p className="text-gray-500 text-xl font-medium">Administrar propietarios, inquilinos y usuarios del sistema</p>
          </div>
        </div>
        {totalCount > 0 && (
          <div className="text-right">
            <p className="text-2xl font-extrabold text-[#0F6CBC]">{totalCount}</p>
            <p className="text-gray-500 text-base font-medium">Usuarios registrados</p>
          </div>
        )}
      </div>
    </header>

    {/* Controls */}
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-8 mb-6 font-sans gap-4 md:gap-0">
      <div className="flex items-center space-x-4 w-full md:w-auto">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar usuarios..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full bg-white border border-gray-300 text-gray-700 placeholder-gray-400 pl-12 rounded-full shadow transition focus:border-[#0F6CBC] focus:ring-2 focus:ring-[#0F6CBC]/20 text-lg font-medium font-sans"
          />
        </div>
        <Button
          variant="outline"
          className="rounded-full border border-[#0F6CBC] text-[#0F6CBC] bg-white hover:bg-[#0F6CBC]/10 transition px-6"
          onClick={refetch}
          disabled={loading}
        >
          <RefreshCw className={`w-5 h-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>
      <div className="flex items-center space-x-2 w-full md:w-auto">
        <Button variant="outline" className="rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 transition px-6">
          <Download className="w-5 h-5 mr-2 text-[#F59E0B]" />
          Exportar CSV
        </Button>
        <Button
          className="rounded-full bg-[#0F6CBC] text-white hover:bg-[#0F6CBC]/90 transition px-8 py-2 font-semibold shadow"
          onClick={handleCrearUsuario}
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Usuario
        </Button>
      </div>
    </div>

    {/* Table */}
    <div className="mx-2 md:mx-8 bg-white border border-gray-200 rounded-xl shadow-sm overflow-x-auto font-sans">
      <Table className="min-w-[700px]">
        <TableHeader>
          <TableRow className="bg-gray-100">
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Nombre</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Email</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Teléfono</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Tipo</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Documento</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Estado</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans">Fecha Registro</TableHead>
            <TableHead className="text-gray-500 font-bold text-lg font-sans text-center w-32">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usuarios.map((usuario) => (
            <TableRow key={usuario.id} className="hover:bg-gray-100 transition font-sans">
              <TableCell className="text-gray-900">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10 shadow">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="bg-gray-200 text-[#0F6CBC] text-xl font-extrabold font-sans">
                      {getInitials(usuario)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-extrabold text-lg font-sans">{formatNombreCompleto(usuario)}</span>
                </div>
              </TableCell>
              <TableCell className="text-gray-700 text-lg font-sans">{usuario.email}</TableCell>
              <TableCell className="text-gray-700 text-lg font-sans">{usuario.persona?.telefono || usuario.telefono || 'N/A'}</TableCell>
              <TableCell>
                <Badge className={`rounded-full px-4 py-1 border-2 font-bold bg-white text-lg font-sans ${obtenerColorRol(getRolPrincipal(usuario))}`}>
                  {getRolPrincipal(usuario)}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-700 font-mono text-lg font-sans">{usuario.persona?.documento_identidad || usuario.documento_identidad || 'N/A'}</TableCell>
              <TableCell>
                <Badge className={`rounded-full px-4 py-1 border-2 font-bold bg-white text-lg font-sans ${obtenerColorEstado(usuario.estado)}`}>
                  {usuario.estado}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-700 text-lg font-sans">{formatFecha(usuario.created_at ?? new Date().toISOString())}</TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-[#0F6CBC] hover:bg-[#0F6CBC]/10 transition h-9 w-9 p-0 font-sans"
                    onClick={() => handleVerUsuario(usuario.id)}
                    title="Ver detalles"
                  >
                    <Eye className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-[#F59E0B] hover:bg-[#F59E0B]/10 transition h-9 w-9 p-0 font-sans"
                    onClick={() => handleEditarUsuario(usuario.id)}
                    title="Editar usuario"
                  >
                    <Edit className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-red-500 hover:bg-red-100 transition h-9 w-9 p-0 font-sans"
                    onClick={() => handleEliminarUsuario(usuario.id)}
                    title="Eliminar usuario"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>

    {/* Pagination */}
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-8 py-6 font-sans gap-4 md:gap-0">
      <p className="text-lg text-gray-500 font-medium">
        Página <span className="font-extrabold text-[#0F6CBC]">{currentPage}</span> de <span className="font-extrabold text-[#0F6CBC]">{totalPages}</span> - Total: <span className="font-extrabold text-[#0F6CBC]">{totalCount}</span> usuarios
      </p>
      <div className="flex items-center space-x-2 w-full md:w-auto">
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 transition px-6 font-sans text-lg font-medium w-full md:w-auto"
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Anterior
        </Button>
        <span className="text-lg text-gray-500 px-2 font-medium font-sans">
          {currentPage} / {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 transition px-6 font-sans text-lg font-medium w-full md:w-auto"
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Siguiente
          <ChevronRight className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>

      {/* Modales */}
      <VerUsuario
        usuarioId={usuarioSeleccionado}
        open={verModalOpen}
        onOpenChange={setVerModalOpen}
        onObtener={verUsuario}
        onEditar={handleEditarUsuario}
        onEliminar={handleEliminarUsuario}
      />

      <EditarUsuario
        usuarioId={usuarioSeleccionado}
        open={editarModalOpen}
        onOpenChange={setEditarModalOpen}
        onEditar={editarUsuario}
        onObtener={verUsuario}
        onTransferirPropiedad={transferirPropiedad}
      />

      <EliminarUsuario
        usuarioId={usuarioSeleccionado}
        open={eliminarModalOpen}
        onOpenChange={setEliminarModalOpen}
        onEliminar={eliminarUsuario}
        onObtener={verUsuario}
      />

      <CrearUsuario
        open={crearModalOpen}
        onOpenChange={setCrearModalOpen}
        onCrear={crearUsuario}
      />
    </div>
  )
}