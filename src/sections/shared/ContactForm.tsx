"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      petInfo: String(data.get("petInfo") ?? ""),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        throw new Error(result.error || "送出失敗，請稍後再試");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "送出失敗，請稍後再試");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-primary-200 bg-primary-50 p-8 text-center">
        <p className="text-lg font-bold text-primary-800">已收到您的訊息！</p>
        <p className="mt-2 text-sm text-primary-700">
          專人將於一個工作日內與您聯繫，若情況緊急請直接致電諮詢專線。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-text">
            您的姓名
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="王小明"
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-text">
            聯絡電話
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="0912-345-678"
            className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
          />
        </div>
      </div>

      <div>
        <label htmlFor="petInfo" className="text-sm font-medium text-text">
          毛孩狀況（品種 / 年齡 / 症狀）
        </label>
        <input
          id="petInfo"
          name="petInfo"
          type="text"
          placeholder="例如：柴犬／12 歲／心臟病，呼吸急促"
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        />
      </div>

      <div>
        <label htmlFor="topic" className="text-sm font-medium text-text">
          諮詢項目
        </label>
        <select
          id="topic"
          name="topic"
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        >
          <option>氧氣機租借</option>
          <option>氧氣機購買</option>
          <option>使用諮詢</option>
          <option>其他問題</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-text">
          留言內容
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="請簡述毛孩狀況與您想了解的內容"
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "送出中..." : "送出諮詢"}
      </Button>
      <p className="text-xs text-text-soft text-center">
        送出即表示您同意我們透過留下的聯絡方式與您聯繫。
      </p>
    </form>
  );
}
