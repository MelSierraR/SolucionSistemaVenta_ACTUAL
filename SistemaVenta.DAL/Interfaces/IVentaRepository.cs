using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using SistemaVenta.Entity;


namespace SistemaVenta.DAL.Interfaces
{
    public interface IVentaRepository : IGenericRepository <Ventum>
    {
        Task<Ventum> Registrar(Ventum entidad);
        Task<List<DetalleVenta>> Reporte(DateTime FechaInicio, DateTime FechaFin);
    }
}
