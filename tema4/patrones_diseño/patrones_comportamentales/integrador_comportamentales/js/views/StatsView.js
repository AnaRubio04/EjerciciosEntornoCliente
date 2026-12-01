export class StatsView {

    render(incidencias) {

        const total = incidencias.length;

        const abiertas = incidencias.filter(
            incidencia => incidencia.state === "Abierta"
        ).length;

        const criticas = incidencias.filter(
            incidencia => incidencia.priority === "Crítica"
        ).length;

        const resueltas = incidencias.filter(
            incidencia => incidencia.state === "Resuelta"
        ).length;

        document.getElementById("total").textContent = total;

        document.getElementById("abiertas").textContent = abiertas;

        document.getElementById("criticas").textContent = criticas;

        document.getElementById("resueltas").textContent = resueltas;
    }
}