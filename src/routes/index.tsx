import { createFileRoute } from "@tanstack/react-router";
import { DrawCalcPage } from "@/views/draw-calc";

export const Route = createFileRoute("/")({
	component: DrawCalcPage,
});
