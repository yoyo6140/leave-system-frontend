"use client";

import AiChat from "@/components/ai-analysis/ai-chat";
import AiChatGuide from "@/components/ai-analysis/ai-chat-guide";

// AI 分析頁：左邊放 AI 聊天元件，右邊放使用說明面板，讓管理者用自然語言查詢請假相關問題
export default function AiAnalysisPage() {
  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <h1 className="text-xl font-semibold">AI 分析</h1>
        <p className="text-sm text-muted-foreground">
          與 AI 助理對話，查詢請假相關問題
        </p>
      </div>
      <div className="mx-auto flex max-w-5xl flex-col gap-4 lg:flex-row">
        <AiChat />
        <div className="w-full shrink-0 lg:w-72">
          <AiChatGuide />
        </div>
      </div>
    </div>
  );
}
