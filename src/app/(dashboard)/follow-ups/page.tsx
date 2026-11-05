"use client";

import { useState } from "react";
import {
  BellRing,
  Clock,
  Send,
  Copy,
  Check,
  Calendar,
  Sparkles,
  ChevronRight,
  Mail,
  Download,
  BookOpen,
  Loader2,
  MessageSquare,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { stringToColor } from "@/lib/utils";
import { useApp, FollowUpItem } from "@/context/AppContext";
import {
  FOLLOW_UP_SCENARIOS,
  FollowUpScenario,
  interpolateFollowUpTemplate,
  generateIcsCalendarFile,
  generateGoogleCalendarUrl,
} from "@/lib/follow-up-templates";
import { cleanAIMarkdownArtifacts } from "@/lib/monetization";
import { callAI } from "@/lib/ai-client";

export default function FollowUpsPage() {
  const {
    followUps,
    markFollowUpSent,
    userProfile,
    activeFollowUpsCount,
    applications,
    showToast,
    clearAllApplications,
  } = useApp();

  const hasDemoFollowUps = followUps.some((f) => f.id.startsWith("fu-") && f.id.length < 8);

  const [selectedItem, setSelectedItem] = useState<FollowUpItem | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<FollowUpScenario | null>(null);
  const [selectedAppId, setSelectedAppId] = useState<string>(applications[0]?.id || "");
  const [templateLanguage, setTemplateLanguage] = useState<"ru" | "en">("ru");
  const [editableText, setEditableText] = useState("");
  const [copied, setCopied] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Auto-detect applications with 5-7+ days without follow-up (Module 4)
  const staleApplications = applications.filter((app) => {
    if (app.stage !== "applied" && app.stage !== "screening") return false;
    const appliedDate = app.applied_at ? new Date(app.applied_at) : new Date(app.created_at);
    const diffDays = Math.floor((Date.now() - appliedDate.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 5;
  });

  // Selected application details
  const activeApp = applications.find((a) => a.id === selectedAppId) || applications[0] || {
    company: "Яндекс",
    position: "Senior Product Manager",
    applied_at: "2026-10-24T12:00:00Z",
  };

  const currentModalCompany = selectedItem
    ? selectedItem.company
    : selectedScenario
    ? (selectedScenario.titleRu.includes(":") ? selectedScenario.titleRu.split(":")[1].trim() : activeApp.company)
    : activeApp.company;

  const currentModalPosition = selectedItem
    ? selectedItem.position
    : activeApp.position;

  const currentModalSubject = selectedItem
    ? selectedItem.subject
    : selectedScenario
    ? templateLanguage === "en"
      ? selectedScenario.subjectEn.replace("{Position}", currentModalPosition).replace("{Company}", currentModalCompany)
      : selectedScenario.subjectRu.replace("{Должность}", currentModalPosition).replace("{Компания}", currentModalCompany)
    : `Follow-Up: ${currentModalPosition} в ${currentModalCompany}`;

  const handleGenerateAiFollowUp = async (companyName?: string, positionName?: string) => {
    const comp = companyName || activeApp.company;
    const pos = positionName || activeApp.position;
    setIsGeneratingAi(true);

    const rawName = userProfile.name?.trim() || "";
    const isIdOrEmail = /^g?\d{7,}$/i.test(rawName) || rawName.includes("@") || !rawName;
    const candidateDisplayName = isIdOrEmail ? "Соискатель" : rawName;
    const candidateContact = userProfile.phone || userProfile.email || "+7 (999) 000-00-00";

    const systemPrompt = "Ты опытный карьерный консультант. Составь краткое, вежливое, живое деловое письмо-напоминание (Follow-Up) рекрутеру от лица кандидата. Пиши только чистый человеческий текст. СТРОЖАЙШЕ ЗАПРЕЩЕНО: использовать Markdown-звёздочки (**), решётки (#), обратные кавычки (`), вставлять мета-заголовки вроде 'Компания:' или 'Тема:' в начало письма. Не переводи название компании.";

    const userPrompt = `Составь готовый Follow-Up на вакансию ${pos} в компании ${comp}.
Кандидат: ${candidateDisplayName}
Контакты: ${candidateContact}

ТРЕБОВАНИЯ:
- Начни сразу с вежливого обращения ('Здравствуйте!' или 'Добрый день!').
- Напомни, что откликался на вакансию «${pos}» в «${comp}» неделю назад.
- Кратко в 1-2 предложениях подчеркни интерес к команде ${comp} и ключевую пользу кандидата.
- Вежливо спроси, удалось ли ознакомиться с резюме и требуются ли дополнительные данные (кейсы, рекомендации).
- В подписи укажи ТОЛЬКО:
С уважением,
${candidateDisplayName}
${candidateContact}
- ЗАПРЕЩЕНО писать слово 'Компания:' в подписи или в заголовке!`;

    const cleanLetterText = (raw: string): string => {
      let t = cleanAIMarkdownArtifacts(raw || "");
      // 1. Remove accidental leading headers like "Компания: ...", "Тема: ..."
      t = t.replace(/^(?:Компания|Company|Тема|Subject|Кому|To|От кого|From)[:\s]+[^\n]*\n+/gi, "");
      t = t.replace(/^(?:Компания|Company|Тема|Subject|Кому|To|От кого|From)[:\s]+[^\n]*\n+/gi, "");
      // 2. Fix hallucinated signature like "Компания: Смарт Дистрибьюшн (g89831315904)"
      t = t.replace(/Компания:\s*[^\n]+(?:\(([^)]+)\))?/gi, (_, inside) => {
        if (!inside) return "";
        const cleanInside = inside.trim();
        return /^g?\d{7,}$/i.test(cleanInside) ? candidateDisplayName : cleanInside;
      });
      // 3. Remove raw id if it ended up as candidate name
      if (isIdOrEmail && rawName) {
        t = t.replace(new RegExp(`\\b${rawName}\\b`, "g"), candidateDisplayName);
      }
      return t.replace(/\n{3,}/g, "\n\n").trim();
    };

    try {
      const res = await callAI({
        systemPrompt,
        userPrompt,
        temperature: 0.3,
        mode: "follow_up",
      });

      const cleaned = cleanLetterText(res.text);

      if (cleaned) {
        setEditableText(cleaned);
        setSelectedItem(null);
        setSelectedScenario({
          id: "ai-custom",
          titleRu: `ИИ Follow-Up: ${comp}`,
          titleEn: `AI Follow-Up: ${comp}`,
          badgeRu: "✨ Сгенерировано ИИ",
          badgeEn: "✨ AI Generated",
          subjectRu: `Уточнение статуса отклика: ${pos} в ${comp}`,
          subjectEn: `Status update: ${pos} at ${comp}`,
          templateRu: cleaned,
          templateEn: cleaned,
        });
        showToast(`✓ Персональный Follow-Up для «${comp}» готов!`);
      }
    } catch (err) {
      console.warn("AI Follow-up error:", err);
      // High-grade fallback
      const fallback = `Здравствуйте!

На прошлой неделе я отправил отклик на вакансию «${pos}» в компании «${comp}». Хочу подтвердить свою искреннюю заинтересованность в этой роли и присоединении к вашей команде.

Мой практический опыт максимально сфокусирован на задачах этой должности, и я уверен, что смогу быстро включиться в работу и принести ощутимую пользу проектам ${comp}.

Подскажите, пожалуйста, удалось ли нанимающему менеджеру ознакомиться с моим резюме и есть ли необходимость предоставить дополнительные материалы (портфолио, кейсы, рекомендации)?

Буду рад любой обратной связи.

С уважением,
${candidateDisplayName}
${candidateContact}`;

      setEditableText(fallback);
      setSelectedItem(null);
      setSelectedScenario({
        id: "ai-custom",
        titleRu: `ИИ Follow-Up: ${comp}`,
        titleEn: `AI Follow-Up: ${comp}`,
        badgeRu: "✨ Проверенный Follow-Up",
        badgeEn: "✨ Verified Follow-Up",
        subjectRu: `Уточнение статуса отклика: ${pos} в ${comp}`,
        subjectEn: `Status update: ${pos} at ${comp}`,
        templateRu: fallback,
        templateEn: fallback,
      });
      showToast(`✓ Follow-Up для «${comp}» сформирован!`);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const openQueueModal = (item: FollowUpItem) => {
    setSelectedItem(item);
    setSelectedScenario(null);
    const rawName = userProfile.name?.trim() || "";
    const isIdOrEmail = /^g?\d{7,}$/i.test(rawName) || rawName.includes("@") || !rawName;
    const candidateDisplayName = isIdOrEmail ? "Соискатель" : rawName;
    const phonePart = userProfile.phone ? `\n${userProfile.phone}` : "";
    const fullMessage = cleanAIMarkdownArtifacts(
      `${item.template}\n\nС уважением,\n${candidateDisplayName}${phonePart}`
    );
    setEditableText(fullMessage);
    setCopied(false);
  };

  const openLibraryModal = (scenario: FollowUpScenario) => {
    setSelectedScenario(scenario);
    setSelectedItem(null);

    const rawName = userProfile.name?.trim() || "";
    const isIdOrEmail = /^g?\d{7,}$/i.test(rawName) || rawName.includes("@") || !rawName;
    const candidateDisplayName = isIdOrEmail ? "Соискатель" : rawName;

    const rawTemplate = templateLanguage === "en" ? scenario.templateEn : scenario.templateRu;
    const interpolated = interpolateFollowUpTemplate(rawTemplate, {
      company: activeApp.company,
      position: activeApp.position,
      topSkill: "A/B-тестирование, CI/CD и системный дизайн",
      keyMetric: "+24% к конверсии в оплату и сокращение time-to-value с 7 дней до 4 часов",
      candidateName: candidateDisplayName,
      phone: userProfile.phone,
      email: userProfile.email,
    });

    setEditableText(cleanAIMarkdownArtifacts(interpolated));
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cleanAIMarkdownArtifacts(editableText));
    setCopied(true);
    showToast("✓ Текст письма скопирован в буфер обмена!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadIcs = () => {
    const icsContent = generateIcsCalendarFile({
      company: currentModalCompany,
      position: currentModalPosition,
      applied_at: activeApp.applied_at,
    });

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `FollowUp_${currentModalCompany.replace(/\s+/g, "_")}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("✓ Файл напоминания в календарь (.ics на +6 дней) скачан!");
  };

  const handleOpenGoogleCalendar = () => {
    const gCalUrl = generateGoogleCalendarUrl({
      company: currentModalCompany,
      position: currentModalPosition,
      applied_at: activeApp.applied_at,
      messageText: editableText,
    });
    window.open(gCalUrl, "_blank", "noopener,noreferrer");
    showToast("✓ Напоминание открыто в Google Календаре (+5 дней)!");
  };

  const handleSendEmail = () => {
    const mailto = `mailto:${selectedItem?.contactEmail || ""}?subject=${encodeURIComponent(
      currentModalSubject
    )}&body=${encodeURIComponent(editableText)}`;
    window.open(mailto, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <BellRing className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 shrink-0" />
            <span>Центр напоминаний (Follow-Up)</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Вежливые напоминания рекрутерам на 5–7 день повышают конверсию в интервью на ~34%.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => handleGenerateAiFollowUp()}
            disabled={isGeneratingAi}
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-md shadow-primary/20 cursor-pointer flex items-center justify-center gap-1.5 h-8 sm:h-9"
          >
            {isGeneratingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
            <span>✨ Написать Follow-Up с ИИ</span>
          </Button>

          <Badge variant="outline" className="text-xs bg-amber-500/10 text-amber-400 border-amber-500/30 font-semibold py-1">
            {activeFollowUpsCount} {activeFollowUpsCount === 1 ? "напоминание ждёт" : "напоминания ждут"}
          </Badge>
        </div>
      </div>

      {/* Demo Notice Banner */}
      {hasDemoFollowUps && (
        <div className="p-3 sm:px-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-left">
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px] uppercase border border-amber-500/30 shrink-0">
              Демо-режим
            </span>
            <span className="text-[11px] sm:text-xs text-slate-200">
              Сейчас показаны демонстрационные напоминания для наглядности работы центра дожимов.
            </span>
          </div>
          <Button
            size="sm"
            onClick={clearAllApplications}
            className="w-full sm:w-auto h-7 text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 cursor-pointer font-semibold shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1 text-amber-400" />
            🗑 Очистить примеры и начать с чистого листа
          </Button>
        </div>
      )}

      {/* Overdue/Stale applications alert banner (Module 4) - Redesigned modern interactive card */}
      {staleApplications.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/[0.09] via-amber-950/20 to-background/60 backdrop-blur-md shadow-lg shadow-amber-950/20 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-sm text-foreground">
                    Пора отправить напоминание (Follow-Up)
                  </h3>
                  <Badge variant="outline" className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border-amber-500/40 py-0.5">
                    {staleApplications.length} {staleApplications.length === 1 ? "отклик ждёт" : "откликов ждут"} ответа 5+ дней
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Рекрутеры получают сотни откликов. Вежливый Follow-Up на 5-7 день поднимает отклик в верх почты и повышает шанс на интервью на ~34%.
                </p>
              </div>
            </div>

            <Button
              size="sm"
              onClick={() => handleGenerateAiFollowUp(staleApplications[0].company, staleApplications[0].position)}
              disabled={isGeneratingAi}
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shrink-0 cursor-pointer shadow-md shadow-amber-600/20 flex items-center justify-center gap-1.5 h-8 sm:h-9"
            >
              {isGeneratingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-amber-200" />}
              <span>Сгенерировать для {staleApplications[0].company}</span>
            </Button>
          </div>

          {/* Interactive Company Pills */}
          <div className="pt-2 border-t border-amber-500/20 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-amber-300/80 mr-1">
              Выберите отклик для быстрой генерации:
            </span>
            {staleApplications.map((app) => {
              const appliedDate = app.applied_at ? new Date(app.applied_at) : new Date(app.created_at);
              const days = Math.max(5, Math.floor((Date.now() - appliedDate.getTime()) / (1000 * 60 * 60 * 24)));
              return (
                <button
                  key={app.id}
                  onClick={() => handleGenerateAiFollowUp(app.company, app.position)}
                  disabled={isGeneratingAi}
                  className="group flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border/80 bg-background/80 hover:bg-amber-500/15 hover:border-amber-500/40 text-xs text-foreground transition-all cursor-pointer shadow-xs"
                  title={`Сгенерировать персональный Follow-Up для ${app.company}`}
                >
                  <span
                    className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                    style={{ backgroundColor: stringToColor(app.company) }}
                  >
                    {app.company.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="font-semibold text-foreground group-hover:text-amber-200">{app.company}</span>
                  <span className="text-[11px] text-muted-foreground truncate max-w-[120px] hidden sm:inline">
                    ({app.position})
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 font-medium">
                    {days} дн.
                  </span>
                  <Sparkles className="w-3 h-3 text-amber-400 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-card/70 border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
              ⚡
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-medium">Оптимальное окно</div>
              <div className="text-base font-bold text-foreground">5 — 7 дней после подачи</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
              📈
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-medium">Рост конверсии</div>
              <div className="text-base font-bold text-emerald-400">+34% к шансу на интервью</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
              🎯
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-medium">Календарь</div>
              <div className="text-base font-bold text-foreground">Синхронизация .ICS</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SECTION 1: Active Follow-Up Queue */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <span>Очередь активных напоминаний</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              {followUps.length}
            </span>
          </h2>
        </div>

        {followUps.length === 0 ? (
          <Card className="bg-card/50 border-border border-dashed p-8 text-center space-y-2">
            <BellRing className="w-8 h-8 text-muted-foreground mx-auto opacity-50" />
            <div className="font-semibold text-sm">Очередь напоминаний пуста</div>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Когда вы отправляете отклики через Канбан-трекер, они автоматически попадают в очередь на 5-7 день.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {followUps.map((item) => (
              <Card
                key={item.id}
                className={`bg-card/70 border-border transition-all flex flex-col justify-between ${
                  item.sent ? "opacity-60 bg-muted/20" : "hover:border-primary/40"
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                        style={{ backgroundColor: stringToColor(item.company) }}
                      >
                        {item.company.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <CardTitle className="text-sm font-bold truncate max-w-[150px]">
                            {item.company}
                          </CardTitle>
                          {item.id.startsWith("fu-") && item.id.length < 8 && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30 shrink-0">
                              ПРИМЕР
                            </span>
                          )}
                        </div>
                        <CardDescription className="text-xs truncate max-w-[150px]">
                          {item.position}
                        </CardDescription>
                      </div>
                    </div>

                    {item.sent ? (
                      <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                        Отправлено
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          item.urgency === "overdue"
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                            : item.urgency === "today"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                        }`}
                      >
                        {item.daysElapsed} дн. назад
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  <div className="p-2.5 rounded-lg bg-background/50 border border-border/60 text-xs text-muted-foreground line-clamp-2">
                    {item.subject}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openQueueModal(item)}
                      className="text-xs flex-1 cursor-pointer"
                    >
                      ✉ Открыть шаблон
                    </Button>

                    {!item.sent && (
                      <Button
                        size="sm"
                        onClick={() => markFollowUpSent(item.id)}
                        className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer px-2.5"
                        title="Отметить отправленным"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 2: 6 Scenarios Follow-Up Library */}
      <div className="space-y-4 pt-6 border-t border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <span>Библиотека 6 проверенных сценариев Follow-Up (RU / EN)</span>
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Каждый шаблон автоматически адаптируется под выбранную вакансию и ваши ключевые навыки.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Target Job Selector */}
            <Select value={selectedAppId} onValueChange={(val) => setSelectedAppId(val || "")}>
              <SelectTrigger className="w-[180px] sm:w-[210px] h-8 text-xs bg-card border-border">
                <SelectValue placeholder="Выберите вакансию" />
              </SelectTrigger>
              <SelectContent>
                {applications.map((app) => (
                  <SelectItem key={app.id} value={app.id} className="text-xs">
                    {app.company} ({app.position})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Language Toggle */}
            <div className="flex items-center rounded-lg border border-border bg-card p-0.5 h-8">
              <button
                type="button"
                onClick={() => setTemplateLanguage("ru")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                  templateLanguage === "ru"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => setTemplateLanguage("en")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                  templateLanguage === "en"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* 6 Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FOLLOW_UP_SCENARIOS.map((sc) => (
            <Card
              key={sc.id}
              className="bg-card/70 border-border hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-primary/10 text-primary border-primary/30 font-semibold"
                  >
                    {templateLanguage === "en" ? sc.badgeEn : sc.badgeRu}
                  </Badge>
                </div>
                <CardTitle className="text-sm font-bold pt-1.5 leading-snug">
                  {templateLanguage === "en" ? sc.titleEn : sc.titleRu}
                </CardTitle>
                <CardDescription className="text-[11px] truncate text-muted-foreground/80 pt-1">
                  {templateLanguage === "en"
                    ? sc.subjectEn.replace("{Position}", activeApp.position).replace("{Company}", activeApp.company)
                    : sc.subjectRu.replace("{Должность}", activeApp.position).replace("{Компания}", activeApp.company)}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="p-2.5 rounded-lg bg-background/50 border border-border/60 text-xs text-muted-foreground line-clamp-3 mb-3 leading-relaxed">
                  {templateLanguage === "en" ? sc.templateEn : sc.templateRu}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => openLibraryModal(sc)}
                    className="text-xs bg-primary text-primary-foreground hover:bg-primary/90 flex-1 cursor-pointer h-7 font-semibold"
                  >
                    <span>Использовать</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleDownloadIcs}
                    title="Скачать напоминание в календарь (.ics на +6 дней)"
                    className="h-7 text-xs border-border cursor-pointer px-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal for Queue or Scenario Template - High Quality Redesign */}
      <Dialog
        open={!!selectedItem || !!selectedScenario}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedItem(null);
            setSelectedScenario(null);
          }
        }}
      >
        <DialogContent className="w-[calc(100vw-1.5rem)] sm:max-w-2xl max-h-[90vh] overflow-x-hidden overflow-y-auto p-4 sm:p-6 bg-card border border-border text-foreground rounded-2xl shadow-2xl flex flex-col gap-4">
          <DialogHeader className="space-y-1.5 pb-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-base sm:text-lg font-bold text-foreground truncate">
                  {selectedItem
                    ? `Follow-Up: ${selectedItem.company}`
                    : selectedScenario
                    ? templateLanguage === "en" ? selectedScenario.titleEn : selectedScenario.titleRu
                    : "Шаблон Follow-Up"}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground truncate">
                  Отклик на «{currentModalPosition}» в компании «{currentModalCompany}». Готово к отправке.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Subject Line Bar with 1-Click Copy */}
          <div className="space-y-3">
            <div className="p-2.5 sm:p-3 rounded-xl bg-background/80 border border-border/80 text-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-muted-foreground font-semibold shrink-0">Тема:</span>
                <span className="font-medium text-foreground truncate" title={currentModalSubject}>
                  {currentModalSubject}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(currentModalSubject);
                  showToast("✓ Тема письма скопирована!");
                }}
                className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                title="Скопировать тему письма"
              >
                <Copy className="w-3.5 h-3.5 mr-1" />
                <span className="hidden sm:inline">Скопировать тему</span>
              </Button>
            </div>

            {/* Letter Body - Beautiful Inter Sans Font! */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
                <span>Текст сообщения (доступен для редактирования):</span>
                <span className="text-[10px] text-emerald-400 font-normal">✓ Чистый человеческий текст</span>
              </div>
              <Textarea
                value={editableText}
                onChange={(e) => setEditableText(cleanAIMarkdownArtifacts(e.target.value))}
                rows={11}
                className="w-full text-xs sm:text-sm font-sans leading-relaxed bg-background/80 border-border/80 focus:border-primary/60 rounded-xl p-3.5 sm:p-4 resize-y transition shadow-inner"
                placeholder="Текст письма..."
              />
            </div>
          </div>

          {/* Two-Row Clean Actions Footer - Zero horizontal scrollbar! */}
          <div className="pt-2 border-t border-border/70 flex flex-col gap-2.5">
            {/* Row 1: Primary action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
              <Button
                size="sm"
                onClick={handleSendEmail}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm font-bold shadow-md shadow-primary/20 h-9 px-4 flex items-center justify-center gap-2 cursor-pointer order-1 sm:order-2 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Отправить письмо</span>
              </Button>

              <div className="flex items-center gap-2 order-2 sm:order-1 flex-1 min-w-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="flex-1 sm:flex-initial text-xs h-9 border-border hover:bg-muted/60 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Скопировано!" : "Копировать текст"}</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(cleanAIMarkdownArtifacts(editableText));
                    showToast("✓ Текст для мессенджера (Telegram / WhatsApp) скопирован!");
                  }}
                  className="flex-1 sm:flex-initial text-xs h-9 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  title="Скопировать для отправки в Telegram или WhatsApp"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>В Telegram / WhatsApp</span>
                </Button>
              </div>
            </div>

            {/* Row 2: Secondary calendar sync row */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-background/50 border border-border/60 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 text-[11px] font-medium">
                <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Запланировать напоминание:</span>
              </span>

              <div className="flex items-center gap-2 ml-auto">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleOpenGoogleCalendar}
                  className="h-7 px-2 text-[11px] text-primary hover:text-primary hover:bg-primary/10 flex items-center gap-1 cursor-pointer font-medium"
                >
                  <Calendar className="w-3 h-3" />
                  <span>Google Календарь (+5 дн)</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownloadIcs}
                  className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
                  title="Скачать напоминание в календарь (.ics на +6 дней)"
                >
                  <Download className="w-3 h-3 text-amber-400" />
                  <span>Скачать .ICS</span>
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
