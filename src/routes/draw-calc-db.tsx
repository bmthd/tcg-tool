import { createFileRoute } from "@tanstack/react-router";
import { DrawCalcDBPage } from "@/views/draw-calc-db";

export const Route = createFileRoute("/draw-calc-db")({
	component: DrawCalcDBPage,
});
