import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const { locale, toggleLocale } = useLocale();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLocale}
      className="gap-2 rounded-full px-4 h-9 shadow-sm border-border/60 hover:bg-muted/50 transition-all duration-300"
    >
      <Languages className="w-4 h-4 text-muted-foreground" />
      <span className="font-medium text-xs">
        {locale === 'en' ? '中 / EN' : 'EN / 中'}
      </span>
    </Button>
  );
}
