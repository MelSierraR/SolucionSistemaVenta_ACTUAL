using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using SistemaVenta.Entity;

namespace SistemaVenta.BLL.Interfaces
{
    public interface IVentaService
    {
        Task<List<Producto>> ObtenerProductos(string busqueda);

        Task<Ventum> Registrar(Ventum entidad);

        Task<List<Ventum>> Historial(string numeroVenta, string fechaInicio, string fechaFin);
        Task<Ventum> Detalle(string numeroVenta);
        Task<List<DetalleVenta>> Reporte(string fechaInicio, string fechaFin);

    }
}
