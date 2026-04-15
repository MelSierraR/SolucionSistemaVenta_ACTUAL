jQuery(document).ready(function () {

    $("div.container-fluid").LoadingOverlay("show");

    fetch("/DashBoard/ObtenerResumen")
        .then(response => {
            $("div.container-fluid").LoadingOverlay("hide");
            return response.ok ? response.json() : Promise.reject(response);
        })
        .then(responseJson => {

            if (responseJson.estado) {

                // ==== TARJETAS ====
                let d = responseJson.objeto;

                $("#totalVenta").text(d.totalVentas);
                $("#totalIngresos").text(d.totalIngresos);
                $("#totalProductos").text(d.totalProductos);
                $("#totalCategorias").text(d.totalCategorias);

                // ==== DATOS GRÁFICO DE BARRAS ====
                let barchart_labels, barchart_data;

                if (Array.isArray(d.ventasUltimaSemana) && d.ventasUltimaSemana.length > 0) {
                    barchart_labels = d.ventasUltimaSemana.map(item => item.fecha);
                    barchart_data = d.ventasUltimaSemana.map(item => item.total);
                } else {
                    barchart_labels = ["Sin resultados"];
                    barchart_data = [0];
                }

                // ==== DATOS GRÁFICO DE PIE ====
                let piechart_labels, piechart_data;

                if (Array.isArray(d.productosTopUltimaSemana) && d.productosTopUltimaSemana.length > 0) {
                    piechart_labels = d.productosTopUltimaSemana.map(item => item.producto);
                    piechart_data = d.productosTopUltimaSemana.map(item => item.cantidad);
                } else {
                    piechart_labels = ["Sin resultados"];
                    piechart_data = [0];
                }

                // ==== GRÁFICO DE BARRAS ====
                const ctxBar = document.getElementById("chartVentas");

                if (ctxBar) {
                    new Chart(ctxBar, {
                        type: 'bar',
                        data: {
                            labels: barchart_labels,
                            datasets: [{
                                label: "Cantidad",
                                data: barchart_data,
                                backgroundColor: "#4e73df",
                                hoverBackgroundColor: "#2e59d9",
                                borderColor: "#4e73df",
                                borderWidth: 1,
                                maxBarThickness: 50 // ✅ ahora correctamente ubicado
                            }]
                        },
                        options: {
                            maintainAspectRatio: false,
                            responsive: true,
                            plugins: {
                                legend: {
                                    display: false
                                }
                            },
                            scales: {
                                x: {
                                    grid: {
                                        display: false,
                                        drawBorder: false
                                    }
                                },
                                y: {
                                    beginAtZero: true,
                                    ticks: {
                                        stepSize: 1
                                    }
                                }
                            }
                        }
                    });
                }

                // ==== GRÁFICO DE PIE ====
                const ctxPie = document.getElementById("chartProductos");

                if (ctxPie) {
                    new Chart(ctxPie, {
                        type: 'doughnut',
                        data: {
                            labels: piechart_labels,
                            datasets: [{
                                data: piechart_data,
                                backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', "#FF785B"],
                                hoverBackgroundColor: ['#2e59d9', '#17a673', '#2c9faf', "#FF5733"],
                                hoverBorderColor: "rgba(234, 236, 244, 1)"
                            }]
                        },
                        options: {
                            maintainAspectRatio: false,
                            responsive: true,
                            plugins: {
                                legend: {
                                    display: true,
                                    position: 'bottom'
                                },
                                tooltip: {
                                    backgroundColor: "rgb(255,255,255)",
                                    bodyColor: "#858796",
                                    borderColor: '#dddfeb',
                                    borderWidth: 1,
                                    padding: 15,
                                    displayColors: false,
                                    caretPadding: 10
                                }
                            },
                            cutout: '80%' // reemplaza cutoutPercentage
                        }
                    });
                }

            } else {
                console.warn("⚠️ No se recibieron datos válidos del servidor.");
            }
        })
        .catch(err => {
            console.error("❌ Error cargando resumen:", err);
            $("div.container-fluid").LoadingOverlay("hide");
        });
});
