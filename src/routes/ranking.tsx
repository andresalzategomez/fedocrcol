import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Medal, Trophy } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SimpleTable } from "@/components/simple-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TableCell, TableRow } from "@/components/ui/table";
import { DEMO_LEAGUES, DEMO_RANKING, leagueById } from "@/data/demo";
import { computeLeagueStandings } from "@/lib/ocr-data";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "Ranking nacional OCR y clasificación al Mundial — FEDOCR" },
      {
        name: "description",
        content: "Ranking individual acumulado y escalafón interligas de la temporada, con badge de clasificados al Mundial de OCR.",
      },
      { property: "og:title", content: "Ranking nacional OCR y clasificación al Mundial — FEDOCR" },
      { property: "og:description", content: "Puntajes acumulados de atletas y departamentos en la temporada OCR." },
    ],
  }),
  component: RankingPage,
});

function RankingPage() {
  const standings = computeLeagueStandings(DEMO_RANKING, DEMO_LEAGUES);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      {/* Los datos de esta página son de demostración: el aviso es deliberadamente llamativo. */}
      <div role="alert" className="border-b-2 border-amber-400 bg-amber-400/15">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <AlertTriangle className="size-6 shrink-0 text-amber-400" />
          <p className="text-sm font-semibold text-amber-200 sm:text-base">
            <span className="mr-2 rounded bg-amber-400 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">Datos de muestra</span>
            NO REALES: los atletas, ligas y puntajes de esta página son un ejemplo ilustrativo y no corresponden a resultados oficiales.
          </p>
        </div>
      </div>
      <div className="surface-grit border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="font-display text-5xl sm:text-6xl">Ranking oficial 2026</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Los cinco mejores puntajes de cada atleta suman al escalafón departamental. Los cinco primeros
            del ranking individual obtienen el badge de clasificado al Mundial de OCR.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Tabs defaultValue="individual">
          <TabsList>
            <TabsTrigger value="individual">Individual</TabsTrigger>
            <TabsTrigger value="ligas">Interligas</TabsTrigger>
          </TabsList>

          <TabsContent value="individual" className="mt-6">
            <SimpleTable head={["#", "Atleta", "Liga", "Categoría", "Carreras", "Puntos"]}>
              {DEMO_RANKING.map((row) => (
                <TableRow key={row.athlete}>
                  <TableCell className="font-display text-xl">{row.position}</TableCell>
                  <TableCell className="font-medium">
                    {row.athlete}
                    {row.qualified ? (
                      <Badge className="ml-2 bg-secondary text-secondary-foreground">
                        <Medal className="mr-1 size-3" /> Mundial
                      </Badge>
                    ) : null}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{leagueById(row.tenant_id)?.department}</TableCell>
                  <TableCell className="text-muted-foreground">{row.category}</TableCell>
                  <TableCell className="text-right">{row.races}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">{row.points}</TableCell>
                </TableRow>
              ))}
            </SimpleTable>
          </TabsContent>

          <TabsContent value="ligas" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {standings.map((row, i) => (
                <Card key={row.league.id} className="border-border/70">
                  <CardContent className="flex items-center gap-4 p-5">
                    <span className="flex size-12 items-center justify-center rounded font-display text-2xl"
                      style={{ backgroundColor: `${row.league.primary_color}22`, color: row.league.primary_color }}>
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-display text-2xl leading-tight">{row.league.department}</p>
                      <p className="text-sm text-muted-foreground">
                        {row.athletes} atletas puntuando · {row.qualified} clasificados
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-3xl text-primary">{row.points}</p>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">pts</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <Trophy className="size-4 text-primary" /> El campeón interligas obtiene dos cupos adicionales al Mundial.
            </p>
          </TabsContent>
        </Tabs>
      </div>
      <SiteFooter />
    </div>
  );
}
