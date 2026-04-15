using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using SistemaVenta.AplicacionWeb.Models.ViewModels;
using SistemaVenta.BLL.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace SistemaVenta.AplicacionWeb.Controllers
{
   
    public class PlantillaController : Controller
    {
        private readonly IMapper _mapper;
        private readonly INegocioService _negocioServicio;
        private readonly IVentaService _ventaServicio;
        public PlantillaController(IMapper mapper, INegocioService negocioServicio, IVentaService ventaServicio)
        {
            _mapper = mapper;
            _negocioServicio = negocioServicio;
            _ventaServicio = ventaServicio;
        }
        public IActionResult EnviarClave(string correo, string clave)
        {
            ViewData["Correo"] = correo;
            ViewData["Clave"] = clave;
            ViewData["Url"] = $"{this.Request.Scheme}://{this.Request.Host}";
            return View();
        }

        public async Task<IActionResult> PDFVenta(string numeroVenta)
        {
            // Obtener datos de venta y negocio
            VMVentum vmVenta = _mapper.Map<VMVentum>(await _ventaServicio.Detalle(numeroVenta));
            VMNegocio vmNegocio = _mapper.Map<VMNegocio>(await _negocioServicio.Obtener());

            // ✅ Convertir el logo Firebase a base64
            string logoBase64 = await ObtenerImagenBase64DesdeUrl(vmNegocio.UrlLogo);
            vmNegocio.Base64Logo = logoBase64;

            // Preparar el modelo para la vista PDF
            VMPDFVenta modelo = new VMPDFVenta
            {
                negocio = vmNegocio,
                venta = vmVenta
            };

            return View(modelo);
        }


        public async Task<string> ObtenerImagenBase64DesdeUrl(string url)
        {
            using (HttpClient client = new HttpClient())
            {
                var imageBytes = await client.GetByteArrayAsync(url);
                return Convert.ToBase64String(imageBytes);
            }
        }


        public IActionResult RestablecerClave(string clave)
        {
            ViewData["Clave"] = clave;
            return View();
        }
    }
}
