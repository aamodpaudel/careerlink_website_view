"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import RequestCircleForm from "./request-circle-form";
import RequestCircleBanner from "./request-circle-banner";

export default function RequestCircleButton() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <RequestCircleBanner />

      <div className="text-center mt-8">
        <Button
          size="lg"
          className="text-white px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 bg-pink-600 hover:bg-pink-700"
          onClick={() => setIsDialogOpen(true)}
        >
          <Plus className="h-5 w-5 mr-2" />
          Request Your Ideal Circle
        </Button>
      </div>

      <RequestCircleForm isOpen={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
