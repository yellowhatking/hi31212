import AnalyzerForm from './analyzer-form';

export default function RewardAnalyzerPage() {
  return (
    <main className="flex-1 bg-gradient-to-b from-[#0d122e] via-background to-background">
      <section className="py-20 md:py-28">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-300 drop-shadow-[0_0_15px_rgba(89,220,254,0.5)]">
              AI Reward Trend Analyzer
            </h1>
            <p className="text-lg text-muted-foreground mt-4">
              Leverage AI to discover the most appealing gift cards for your next giveaway based on user activity and market trends.
            </p>
          </div>
          <AnalyzerForm />
        </div>
      </section>
    </main>
  );
}
