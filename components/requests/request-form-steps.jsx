import { ImageField } from "@/components/admin/image-field";
import { NativeSelect } from "@/components/admin/native-select";
import { TextareaField } from "@/components/admin/textarea-field";
import { FormField } from "@/components/auth/form-field";
import { CategoryImage } from "@/components/public/category-image";
import { Rows, Section } from "@/components/requests/request-details";
import { Label } from "@/components/ui/label";
import { formatDay, formatPrice, formatWeight } from "@/lib/format";
import { getItemFee, getToday, getTotalFee, pickupSlots } from "@/lib/pickup";

// The four steps of request-form.jsx. They only show values and report changes.

export function CategoryStep({ categories, selectedIds, onToggle }) {
  return (
    <fieldset>
      <legend className="mb-4 text-muted-foreground">
        What should we collect? You can choose more than one.
      </legend>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <label
            key={category._id}
            className="flex cursor-pointer items-center gap-3 rounded-xl border bg-card p-3 has-checked:border-primary has-checked:bg-primary/5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
              <CategoryImage category={category} sizes="64px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium wrap-anywhere">{category.name}</span>
              <span className="block text-sm text-muted-foreground">
                {formatPrice(category.pricePerKg)} per kg
              </span>
            </span>
            <input
              type="checkbox"
              checked={selectedIds.includes(category._id)}
              onChange={() => onToggle(category._id)}
              className="size-5 shrink-0 accent-primary"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// errors: { categoryId: { estimatedWeight: ["..."] } }
export function QuantityStep({ items, errors, onChange, onUploading }) {
  return (
    <div className="space-y-5">
      <p className="text-muted-foreground">
        A good guess is enough. Our operator weighs the waste at pickup, and you pay for the real
        weight.
      </p>
      {items.map(({ category, estimatedWeight, description, image }) => {
        const id = category._id;
        return (
          <Section key={id} title={category.name}>
            <div className="space-y-5">
              <FormField
                name={`weight-${id}`}
                label={`Estimated weight in kg (${formatPrice(category.pricePerKg)} per kg)`}
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                value={estimatedWeight}
                onChange={(event) => onChange(id, { estimatedWeight: event.target.value })}
                error={errors[id]?.estimatedWeight?.[0]}
              />
              <TextareaField
                name={`description-${id}`}
                label="Note (optional)"
                placeholder="For example: 3 bags of clean bottles"
                value={description}
                onChange={(event) => onChange(id, { description: event.target.value })}
                error={errors[id]?.description?.[0]}
              />
              <ImageField
                name={`image-${id}`}
                label="Photo (optional)"
                defaultValue={image}
                onChange={(url) => onChange(id, { image: url })}
                onUploading={onUploading}
                canRemove
              />
            </div>
          </Section>
        );
      })}
    </div>
  );
}

function SelectField({ name, label, error, ...selectProps }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <NativeSelect
        id={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...selectProps}
      />
      {error && (
        <p id={`${name}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

// phone is undefined when the user already has a phone number
export function PickupStep({ pickup, areas, errors, onChange, phone, onPhoneChange }) {
  // Each input changes the field that has the same name
  const handleChange = (field) => (event) => onChange({ [field]: event.target.value });

  return (
    <Section title="Where and when">
      <div className="space-y-5">
        <TextareaField
          name="address"
          label="Pickup address"
          placeholder="House, road and floor"
          autoComplete="street-address"
          value={pickup.address}
          onChange={handleChange("address")}
          error={errors.address?.[0]}
        />
        <SelectField
          name="areaId"
          label="City or area"
          options={[
            ["", "Choose your area"],
            ...areas.map((area) => [area._id, `${area.name}, ${area.city}`]),
          ]}
          value={pickup.areaId}
          onChange={handleChange("areaId")}
          error={errors.areaId?.[0]}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            name="preferredDate"
            label="Preferred date"
            type="date"
            min={getToday()}
            value={pickup.preferredDate}
            onChange={handleChange("preferredDate")}
            error={errors.preferredDate?.[0]}
          />
          <SelectField
            name="preferredSlot"
            label="Preferred time"
            options={[["", "Choose a time"], ...pickupSlots.map((slot) => [slot, slot])]}
            value={pickup.preferredSlot}
            onChange={handleChange("preferredSlot")}
            error={errors.preferredSlot?.[0]}
          />
        </div>
        {phone !== undefined && (
          <FormField
            name="phone"
            label="Phone number (saved in your profile, so the operator can call you)"
            type="tel"
            autoComplete="tel"
            placeholder="01712345678"
            value={phone}
            onChange={(event) => onPhoneChange(event.target.value)}
            error={errors.phone?.[0]}
          />
        )}
        <TextareaField
          name="instructions"
          label="Instructions (optional)"
          placeholder="For example: call me at the gate"
          value={pickup.instructions}
          onChange={handleChange("instructions")}
          error={errors.instructions?.[0]}
        />
      </div>
    </Section>
  );
}

export function ReviewStep({ items, pickup, area }) {
  const feeItems = items.map((item) => ({
    category: item.category,
    weight: Number(item.estimatedWeight),
    unitPrice: item.category.pricePerKg,
  }));

  return (
    <div className="space-y-5">
      <Section title="Waste and estimated fee">
        <ul className="divide-y text-sm">
          {feeItems.map(({ category, weight, unitPrice }) => (
            <li key={category._id} className="flex justify-between gap-4 py-3 first:pt-0">
              <div className="min-w-0">
                <p className="font-medium wrap-anywhere">{category.name}</p>
                <p className="text-muted-foreground">
                  {formatWeight(weight)} × {formatPrice(unitPrice)}
                </p>
              </div>
              <p className="shrink-0 tabular-nums">{formatPrice(getItemFee(weight, unitPrice))}</p>
            </li>
          ))}
        </ul>
        <p className="flex justify-between gap-4 border-t pt-4 font-heading text-lg font-bold">
          <span>Estimated fee</span>
          <span className="tabular-nums">{formatPrice(getTotalFee(feeItems))}</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          You pay after the pickup, for the weight we measure.
        </p>
      </Section>

      <Section title="Pickup">
        <Rows
          rows={[
            ["Address", pickup.address],
            ["Area", `${area.name}, ${area.city}`],
            ["Preferred date", `${formatDay(pickup.preferredDate)}, ${pickup.preferredSlot}`],
            ["Instructions", pickup.instructions || "None"],
          ]}
        />
      </Section>
    </div>
  );
}
