/**
 * Single source of truth for Kanti Veda's location-based shipping policy wording.
 * Do not invent fixed shipping fees or unverified free-shipping thresholds.
 */

export const SHIPPING_POLICY_MESSAGE =
  'Shipping charges depend on your delivery location. The applicable shipping charges will be calculated and displayed at checkout.';

export const SHIPPING_POLICY_MESSAGE_HI =
  'शिपिंग शुल्क आपके डिलीवरी स्थान पर निर्भर करता है। लागू शिपिंग शुल्क चेकआउट के समय गणना कर प्रदर्शित किया जाएगा।';

export const SHIPPING_LABEL_SHORT = 'Calculated based on delivery location';
export const SHIPPING_LABEL_SHORT_HI = 'डिलीवरी स्थान के अनुसार';

export const SHIPPING_CHECKOUT_NOTE =
  'Applicable shipping charges depend on your delivery location and PIN code, and will be confirmed clearly before order payment and dispatch.';

export const SHIPPING_CHECKOUT_NOTE_HI =
  'लागू शिपिंग शुल्क आपके डिलीवरी स्थान और पिन कोड पर निर्भर करता है तथा ऑर्डर भुगतान और प्रेषण से पहले स्पष्ट रूप से कन्फर्म किया जाएगा।';

export function getShippingPolicyMessage(isHindi: boolean): string {
  return isHindi ? SHIPPING_POLICY_MESSAGE_HI : SHIPPING_POLICY_MESSAGE;
}

export function getShippingShortLabel(isHindi: boolean): string {
  return isHindi ? SHIPPING_LABEL_SHORT_HI : SHIPPING_LABEL_SHORT;
}
