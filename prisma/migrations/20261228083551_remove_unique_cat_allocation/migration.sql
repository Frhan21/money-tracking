-- DropIndex
DROP INDEX "budget_allocations_budget_plan_id_category_id_key";

-- DropIndex
DROP INDEX "categories_user_id_name_type_key";

-- CreateIndex
CREATE INDEX "budget_allocations_budget_plan_id_idx" ON "budget_allocations"("budget_plan_id");

-- CreateIndex
CREATE INDEX "categories_user_id_idx" ON "categories"("user_id");
