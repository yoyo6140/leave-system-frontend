import { BookOpen, Sparkles, Users } from "lucide-react";

import { Card } from "@/components/ui/card";

type Example = { q: string };

function ExampleList({ items }: { items: Example[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li
          key={item.q}
          className="rounded-lg bg-muted px-2.5 py-1.5 text-xs leading-relaxed text-foreground"
        >
          {item.q}
        </li>
      ))}
    </ul>
  );
}

function Section({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ElementType;
  title: string;
  items: Example[];
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5 text-sm font-medium">
        <Icon className="size-4 text-primary" />
        {title}
      </div>
      <ExampleList items={items} />
    </div>
  );
}

// AI 分析頁右側的使用說明面板：分類列出範例問題，讓使用者知道可以怎麼問
export default function AiChatGuide() {
  return (
    <Card padding="default" className="h-[calc(100vh-10rem)] overflow-y-auto">
      <h2 className="mb-4 text-sm font-semibold">怎麼使用 AI 助理</h2>

      <div className="space-y-5">
        <Section
          icon={Sparkles}
          title="查自己的資料"
          items={[
            { q: "我今年特休還剩幾天？" },
            { q: "我最近請了哪些假？" },
            { q: "我現在年資多久？特休加給跟年資獎金多少？" },
            { q: "如果我做滿 20 年，特休可以放幾天？" },
          ]}
        />

        <Section
          icon={BookOpen}
          title="查規章與法規"
          items={[
            { q: "病假的規定是什麼？" },
            { q: "勞基法第 38 條在講什麼？" },
            { q: "公司特休福利怎麼算？" },
          ]}
        />

        <Section
          icon={Users}
          title="查員工資料（主管專用）"
          items={[
            { q: "幫我查陳志明最近請了哪些假" },
            { q: "幫我統計陳志明今年的請假狀況，依假別分類" },
          ]}
        />
      </div>

      <div className="mt-5 space-y-1.5 border-t border-border pt-4 text-[11px] leading-relaxed text-muted-foreground">
        <p>講得出規章條號（如「第 38 條」）直接講，AI 查得比較準。</p>
        <p>查員工資料可用姓名或員工編號，同名多人時 AI 會請你提供更精確的資訊。</p>
        <p>天數、金額一律以回覆中的數字為準；年資獎金僅為試算，非保證發放。</p>
      </div>
    </Card>
  );
}
