import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

export function PrivacyPolicyCard() {
  return (
    <Card className="w-full max-w-4xl border-border/50 shadow-lg">
      <CardHeader className="text-center pb-2">
        <h1 className="text-3xl font-bold tracking-tight">Politika e Privatësisë</h1>
      </CardHeader>
      
      <CardContent className="space-y-8 px-6 md:px-10">
        {/* Fushëveprimi i Politikës */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Fushëveprimi i Politikës</h2>
          <p className="text-muted-foreground leading-relaxed">
            Kjo Politikë e Privatësisë zbatohet për të gjithë individët, informacioni personal i të cilëve mund të trajtohet — qoftë si kontrollues apo përpunues. Hadithet është botuesi, zhvilluesi, pronari dhe kontrolluesi i aplikacionit, i cili ofron një shërbim gjithëpërfshirës fetar dhe të stilit të jetesës.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Kjo Politikë zbatohet kur përdorni të gjitha faqet, komunikimet dhe shërbimet tona të lidhura me aplikacionin.
          </p>
        </section>

        {/* Angazhimi Ynë ndaj Privatësisë */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🤝</span>
            <h2 className="text-xl font-semibold">Angazhimi Ynë ndaj Privatësisë</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Privatësia juaj është e rëndësishme për ne. Ne respektojmë dhe mbrojmë privatësinë e përdoruesve tanë. Kuptojmë se përdoruesit tanë kujdesen për mënyrën se si mblidhen, përdoren, ndahen dhe mbrohen të dhënat e tyre personale.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Ne e vlerësojmë besimin tuaj dhe angazhohemi ta trajtojmë këtë me përgjegjësi të plotë.
          </p>
        </section>

        {/* Mbledhja dhe Përdorimi i të Dhënave */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📋</span>
            <h2 className="text-xl font-semibold">Mbledhja dhe Përdorimi i të Dhënave</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Kjo Politikë e Privatësisë përshkruan se si mbledhim dhe përpunojmë informacione personale rreth përdoruesve tanë — se si i përdorim dhe mbrojmë këto informacione, dhe të drejtat tuaja në lidhje me to.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Ne e bëjmë këtë me synimin të gjejmë vazhdimisht mënyra për të përmirësuar Shërbimet tona dhe për të rritur cilësinë e përvojës suaj si përdorues.
          </p>
          <p className="text-muted-foreground leading-relaxed italic">
            Informacioni Personal është informacion, ose kombinim i pjesëve të informacionit, që në mënyrë të arsyeshme mund t&apos;ju lejojë ju ose familjen tuaj të identifikoheni.
          </p>
        </section>

        {/* Mosndarja me Palë të Treta */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔒</span>
            <h2 className="text-xl font-semibold">Mosndarja me Palë të Treta</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Përveç siç përshkruhet në këtë Politikë të Privatësisë, Hadithet nuk do t&apos;i japë, shesë, marrë me qira ose huazojë asnjë Informacion Personal për asnjë palë të tretë — përfshirë ndërmjetësit e të dhënave.
          </p>
          <p className="text-muted-foreground leading-relaxed font-medium">
            Ne NUK do t&apos;i përdorim të dhënat tuaja personale jashtë fushëveprimit të kësaj Politike të Privatësisë.
          </p>
        </section>

        {/* Informacioni i Ndjeshëm Personal */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🕌</span>
            <h2 className="text-xl font-semibold">Informacioni i Ndjeshëm Personal</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Duke marrë parasysh natyrën dhe veçoritë e aplikacionit, ne mund të mbledhim informacione personale të ndjeshme në lidhje me ju — në veçanti besimet tuaja fetare.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Ju e kuptoni se mbledhja dhe përpunimi i një informacioni të tillë është në thelb i lidhur me përdorimin e aplikacionit Hadithet dhe shërbimet që ju ofrojmë.
          </p>
          
          {/* Warning Box */}
          <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-50 p-4 dark:bg-amber-950/20">
            <div className="flex items-start gap-3">
              <span className="text-amber-600 dark:text-amber-500">⚠</span>
              <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
                <span className="font-semibold">Kujdes:</span> Nëse kundërshtoni koleksionin tonë të këtyre informacioneve të ndjeshme personale, nuk do të jeni në gjendje të përdorni aplikacionin Hadithet. Në këtë rast, ju këshillojmë të ndaloni përdorimin e tij.
              </p>
            </div>
          </div>
        </section>
      </CardContent>

      <CardFooter className="flex flex-col items-center gap-2 border-t pt-6 mt-6">
        <div className="flex items-center gap-2">
          <span className="text-primary">✦</span>
          <span className="text-xl font-bold">Hadithet</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Hadithet · Të gjitha të drejtat e rezervuara
        </p>
      </CardFooter>
    </Card>
  )
}
