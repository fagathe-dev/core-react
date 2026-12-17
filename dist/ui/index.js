'use client';

// src/ui/components/Base/Avatar.tsx
import { useState } from "react";
import { styled } from "styled-components";
import { useUI } from "core-react";
import { jsx } from "react/jsx-runtime";
var avatarSizes = {
  xs: 18,
  sm: 28,
  base: 36,
  lg: 48
};
var getInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    const first = parts[0]?.[0] ?? "";
    const second = parts[1]?.[0] ?? "";
    return `${first}${second}`.toUpperCase();
  }
  return (name[0] ?? "?").toUpperCase();
};
var AvatarContainer = styled.div`
  width: ${({ $size }) => `${avatarSizes[$size]}px`};
  height: ${({ $size }) => `${avatarSizes[$size]}px`};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.tertiary.subtle};
  color: ${({ theme }) => theme.colors.tertiary.dark};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  font-size: ${({ $size }) => $size === "xs" ? "0.5625rem" : $size === "sm" ? "0.75rem" : $size === "lg" ? "1.125rem" : "0.875rem"};
  overflow: hidden;
  user-select: none;
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;
var AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
var Avatar = ({ src, alt = "", name, size = "base", ...rest }) => {
  const [hasError, setHasError] = useState(false);
  const { imageComponent } = useUI();
  return /* @__PURE__ */ jsx(AvatarContainer, { $size: size, ...rest, children: src && !hasError ? /* @__PURE__ */ jsx(
    AvatarImage,
    {
      as: imageComponent,
      src,
      alt: alt || name || "Avatar",
      width: avatarSizes[size],
      height: avatarSizes[size],
      onError: () => setHasError(true)
    }
  ) : /* @__PURE__ */ jsx("span", { children: getInitials(name) }) });
};

// src/ui/components/Base/Badge.tsx
import { styled as styled2, css } from "styled-components";
var Badge = styled2.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  padding: ${({ theme }) => `2px ${theme.spacing[2]}`};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  line-height: 1.2;
  border-radius: ${({ $pill, theme }) => $pill === true ? theme.radii.pill : theme.radii.sm};
  white-space: nowrap;

  ${({ $color }) => $color && css`
      background-color: ${$color}20;
      color: ${$color};
      border: 1px solid ${$color}40;
    `}

  ${({ $color, $variant = "neutral", theme }) => {
  if ($color) return "";
  switch ($variant) {
    case "primary":
      return css`
          background-color: ${theme.colors.primary.subtle};
          color: ${theme.colors.primary.dark};
        `;
    case "secondary":
      return css`
          background-color: ${theme.colors.secondary.subtle};
          color: ${theme.colors.secondary.dark};
        `;
    case "danger":
      return css`
          background-color: ${theme.colors.danger.subtle};
          color: ${theme.colors.danger.dark};
        `;
    case "success":
      return css`
          background-color: ${theme.colors.success.subtle};
          color: ${theme.colors.success.dark};
        `;
    case "warning":
      return css`
          background-color: ${theme.colors.warning.subtle};
          color: ${theme.colors.warning.dark};
        `;
    case "info":
      return css`
          background-color: ${theme.colors.info.subtle};
          color: ${theme.colors.info.dark};
        `;
    case "neutral":
    default:
      return css`
          background-color: ${theme.colors.background.surfaceActive};
          color: ${theme.colors.text.muted};
        `;
  }
}}
`;

// src/ui/components/Base/Button.tsx
import { styled as styled3, css as css2 } from "styled-components";
import { useLinkProps } from "core-react";
import { jsx as jsx2 } from "react/jsx-runtime";
var sizeStyles = {
  sm: css2`
    padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
    font-size: ${({ theme }) => theme.typography.sizes.xs};
  `,
  base: css2`
    padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[3.5]}`};
    font-size: ${({ theme }) => theme.typography.sizes.sm};
  `,
  lg: css2`
    padding: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[5]}`};
    font-size: ${({ theme }) => theme.typography.sizes.base};
  `
};
var ButtonBase = styled3.button.attrs((props) => ({
  type: props.href || props.as && props.as !== "button" ? void 0 : props.type || "button"
}))`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  font-family: inherit;
  text-decoration: none;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid transparent;
  cursor: pointer;
  line-height: 1.2;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    opacity 0.15s ease;
  white-space: nowrap;
  user-select: none;
  width: ${({ $fullWidth }) => $fullWidth ? "100%" : "auto"};

  ${({ $size = "base" }) => sizeStyles[$size]}

  ${({ $variant = "primary", theme }) => {
  switch ($variant) {
    case "secondary":
      return css2`
          background-color: ${theme.colors.secondary.base};
          color: ${theme.colors.white};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.secondary.hover};
          }
        `;
    case "tertiary":
      return css2`
          background-color: ${theme.colors.tertiary.base};
          color: ${theme.colors.white};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.tertiary.hover};
          }
        `;
    case "danger":
      return css2`
          background-color: ${theme.colors.danger.base};
          color: ${theme.colors.white};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.danger.hover};
          }
        `;
    case "outline":
      return css2`
          background-color: transparent;
          border-color: ${theme.colors.border.default};
          color: ${theme.colors.text.body};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.surfaceHover};
            border-color: ${theme.colors.border.hover};
          }
        `;
    case "ghost":
      return css2`
          background-color: transparent;
          color: ${theme.colors.text.body};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.surfaceHover};
          }
        `;
    case "primary":
    default:
      return css2`
          background-color: ${theme.colors.primary.base};
          color: ${theme.colors.white};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.primary.hover};
          }
        `;
  }
}}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ $loading }) => $loading && css2`
      pointer-events: none;
      opacity: 0.7;
    `}
`;
var Button = ({ href, as, ...props }) => /* @__PURE__ */ jsx2(ButtonBase, { ...props, ...useLinkProps(href, as) });

// src/ui/components/Base/Divider.tsx
import { styled as styled4, css as css3 } from "styled-components";
var Divider = styled4.hr`
  border: none;
  background-color: ${({ theme }) => theme.colors.border.default};
  margin: 0;
  flex-shrink: 0;

  ${({ $orientation = "horizontal", $margin, theme }) => $orientation === "horizontal" ? css3`
          width: 100%;
          height: 1px;
          margin: ${$margin || `${theme.spacing[2]} 0`};
        ` : css3`
          width: 1px;
          height: 100%;
          min-height: 1rem;
          margin: ${$margin || `0 ${theme.spacing[2]}`};
        `}
`;

// src/ui/components/Base/IconButton.tsx
import { styled as styled5 } from "styled-components";
import { useLinkProps as useLinkProps2 } from "core-react";
import { Icon } from "core-react/icons";
import { jsx as jsx3 } from "react/jsx-runtime";
var dimensions = {
  sm: "28px",
  base: "36px",
  lg: "44px"
};
var iconSizes = {
  sm: 14,
  base: 18,
  lg: 22
};
var StyledIconButton = styled5(ButtonBase)`
  padding: 0;
  width: ${({ $size = "base" }) => dimensions[$size]};
  height: ${({ $size = "base" }) => dimensions[$size]};
  border-radius: ${({ $round, theme }) => $round ? theme.radii.full : theme.radii.base};
  flex-shrink: 0;
`;
var IconButton = ({
  name,
  size = "base",
  variant = "ghost",
  round = false,
  ...rest
}) => {
  return /* @__PURE__ */ jsx3(
    StyledIconButton,
    {
      type: "button",
      $size: size,
      $variant: variant,
      $round: round,
      ...rest,
      ...useLinkProps2(rest.href, rest.as),
      children: /* @__PURE__ */ jsx3(Icon, { name, size: iconSizes[size] })
    }
  );
};

// src/ui/components/Base/Link.tsx
import "react";
import { styled as styled6, css as css4 } from "styled-components";
import { useLinkProps as useLinkProps3, useUI as useUI2 } from "core-react";
import { jsx as jsx4 } from "react/jsx-runtime";
var linkStyles = css4`
  color: ${({ theme }) => theme.colors.primary.base};
  text-decoration: none;
  cursor: pointer;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  transition: color 0.15s ease;
  background: none;
  border: none;
  padding: 0;
  font-size: inherit;
  font-family: inherit;

  &:hover {
    color: ${({ theme }) => theme.colors.primary.hover};
    text-decoration: underline;
  }
`;
var StyledAnchor = styled6.a`
  ${linkStyles}
`;
var StyledNonAnchor = styled6.span`
  ${linkStyles}
`;
var Link = ({ as = "a", href, onClick, children, ...rest }) => {
  const linkProps = useLinkProps3(href);
  const { navigation } = useUI2();
  if (as === "a") {
    return /* @__PURE__ */ jsx4(StyledAnchor, { ...linkProps, onClick, ...rest, children });
  }
  const handleClick = (e) => {
    onClick?.(e);
    if (href && !e.defaultPrevented) navigation.push(href);
  };
  return /* @__PURE__ */ jsx4(StyledNonAnchor, { as, onClick: handleClick, ...rest, children });
};

// src/ui/components/Base/SegmentedControl.tsx
import { Icon as Icon2 } from "core-react/icons";
import { useRef } from "react";
import { styled as styled7, css as css5 } from "styled-components";
import { jsx as jsx5, jsxs } from "react/jsx-runtime";
var SIZES = {
  sm: { block: 1.5, inline: 3, font: "xs", icon: 15 },
  md: { block: 2, inline: 3.5, font: "sm", icon: 17 }
};
var Group = styled7.div`
  display: ${({ $fullWidth }) => $fullWidth ? "flex" : "inline-flex"};
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  padding: ${({ theme }) => theme.spacing[1]};
  max-width: 100%;
  border: ${({ theme }) => theme.borders.widths.thin} solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg ?? theme.radii.base};
  background-color: ${({ theme }) => theme.colors.background.surface};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  ${({ $fullWidth }) => $fullWidth && css5`
      width: 100%;

      & > button {
        flex: 1 1 0;
      }
    `}
`;
var Segment = styled7.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  padding: ${({ theme, $size }) => `${theme.spacing[SIZES[$size].block]} ${theme.spacing[SIZES[$size].inline]}`};
  border: none;
  border-radius: ${({ theme }) => theme.radii.base};
  background-color: ${({ $selected, theme }) => $selected ? theme.colors.primary.subtle : "transparent"};
  color: ${({ $selected, theme }) => $selected ? theme.colors.primary.dark : theme.colors.text.body};
  font-family: inherit;
  font-size: ${({ theme, $size }) => theme.typography.sizes[SIZES[$size].font]};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: ${({ $selected, theme }) => $selected ? theme.colors.primary.subtle : theme.colors.background.surfaceHover};
  }

  &:active {
    background-color: ${({ $selected, theme }) => $selected ? theme.colors.primary.subtle : theme.colors.background.surfaceActive};
  }

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borders.focusRing.width} solid${theme.borders.focusRing.color}`};
    outline-offset: -2px;
  }
`;
var SegmentedControl = ({
  options,
  value,
  onChange,
  "aria-label": ariaLabel,
  fullWidth = false,
  size = "md",
  showCheck = false
}) => {
  const buttonsRef = useRef([]);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const tabbableIndex = selectedIndex === -1 ? 0 : selectedIndex;
  const handleKeyDown = (event) => {
    const last = options.length - 1;
    let next;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = selectedIndex >= last ? 0 : selectedIndex + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = selectedIndex <= 0 ? last : selectedIndex - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = options[next];
    if (!target) return;
    onChange(target.value);
    buttonsRef.current[next]?.focus();
  };
  const iconSize = SIZES[size].icon;
  return /* @__PURE__ */ jsx5(Group, { role: "radiogroup", "aria-label": ariaLabel, $fullWidth: fullWidth, onKeyDown: handleKeyDown, children: options.map((option, index) => {
    const selected = index === selectedIndex;
    return /* @__PURE__ */ jsxs(
      Segment,
      {
        ref: (element) => {
          buttonsRef.current[index] = element;
        },
        type: "button",
        role: "radio",
        "aria-checked": selected,
        "aria-label": !option.label ? option.title ?? option.value : void 0,
        tabIndex: index === tabbableIndex ? 0 : -1,
        title: option.title,
        $selected: selected,
        $size: size,
        onClick: () => onChange(option.value),
        children: [
          option.icon ? /* @__PURE__ */ jsx5(Icon2, { name: option.icon, size: iconSize }) : selected && showCheck && /* @__PURE__ */ jsx5(Icon2, { name: "check", size: iconSize }),
          option.label && /* @__PURE__ */ jsx5("span", { children: option.label })
        ]
      },
      option.value
    );
  }) });
};

// src/ui/components/Content/Accordion/Accordion.tsx
import { styled as styled11 } from "styled-components";

// src/ui/components/Content/Accordion/AccordionContent.tsx
import { styled as styled8 } from "styled-components";

// src/ui/components/Content/Accordion/AccordionItemContext.tsx
import { createContext, useContext } from "react";
var AccordionItemContext = createContext(null);
var useAccordionItem = () => {
  const context = useContext(AccordionItemContext);
  if (!context) {
    throw new Error("useAccordionItem must be used within an <AccordionItem>");
  }
  return context;
};

// src/ui/components/Content/Accordion/AccordionContent.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var ContentWrapper = styled8.div`
  display: ${({ $isOpen }) => $isOpen ? "block" : "none"};
  padding-bottom: ${({ theme }) => theme.spacing[3]};
  color: ${({ theme }) => theme.colors.text.body};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;
var AccordionContent = ({ children, ...rest }) => {
  const { isOpen } = useAccordionItem();
  return /* @__PURE__ */ jsx6(ContentWrapper, { $isOpen: isOpen, ...rest, children });
};

// src/ui/components/Content/Accordion/AccordionContext.tsx
import { createContext as createContext2, useContext as useContext2, useState as useState2 } from "react";
import { jsx as jsx7 } from "react/jsx-runtime";
var AccordionContext = createContext2(null);
var useAccordion = () => {
  const context = useContext2(AccordionContext);
  if (!context) {
    throw new Error("useAccordion must be used within an <Accordion>");
  }
  return context;
};
var AccordionProvider = ({
  children,
  multiple = false,
  defaultActiveKeys = []
}) => {
  const [activeKeys, setActiveKeys] = useState2(defaultActiveKeys);
  const toggleKey = (key) => {
    setActiveKeys((prev) => {
      const isOpen = prev.includes(key);
      if (multiple) {
        return isOpen ? prev.filter((k) => k !== key) : [...prev, key];
      }
      return isOpen ? [] : [key];
    });
  };
  return /* @__PURE__ */ jsx7(AccordionContext.Provider, { value: { activeKeys, toggleKey }, children });
};

// src/ui/components/Content/Accordion/AccordionItem.tsx
import { useId } from "react";
import { styled as styled9 } from "styled-components";
import { jsx as jsx8 } from "react/jsx-runtime";
var ItemWrapper = styled9.div`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
`;
var AccordionItem = ({ itemKey, children, ...rest }) => {
  const autoKey = useId();
  const key = itemKey || autoKey;
  const { activeKeys, toggleKey } = useAccordion();
  const isOpen = activeKeys.includes(key);
  const itemContextValue = {
    itemKey: key,
    isOpen,
    toggle: () => toggleKey(key)
  };
  return /* @__PURE__ */ jsx8(AccordionItemContext.Provider, { value: itemContextValue, children: /* @__PURE__ */ jsx8(ItemWrapper, { ...rest, children }) });
};

// src/ui/components/Content/Accordion/AccordionTrigger.tsx
import { Icon as Icon3 } from "core-react/icons";
import { styled as styled10 } from "styled-components";
import { jsx as jsx9, jsxs as jsxs2 } from "react/jsx-runtime";
var StyledTriggerButton = styled10.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[3]} 0`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text.heading};
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${({ theme }) => theme.colors.primary.base};
  }

  & > i {
    transition: transform 0.2s ease;
    transform: ${({ $isOpen }) => $isOpen ? "rotate(180deg)" : "rotate(0deg)"};
  }
`;
var AccordionTrigger = ({ children, ...rest }) => {
  const { isOpen, toggle } = useAccordionItem();
  return /* @__PURE__ */ jsxs2(StyledTriggerButton, { type: "button", $isOpen: isOpen, onClick: toggle, "aria-expanded": isOpen, ...rest, children: [
    /* @__PURE__ */ jsx9("span", { children }),
    /* @__PURE__ */ jsx9(Icon3, { name: "chevron-down", size: 18 })
  ] });
};

// src/ui/components/Content/Accordion/Accordion.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
var Container = styled11.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  border-top: 1px solid ${({ theme }) => theme.colors.border.default};
`;
var BaseAccordion = ({ children, multiple, defaultActiveKeys, ...rest }) => {
  return /* @__PURE__ */ jsx10(AccordionProvider, { multiple, defaultActiveKeys, children: /* @__PURE__ */ jsx10(Container, { ...rest, children }) });
};
var Accordion = Object.assign(BaseAccordion, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent
});

// src/ui/components/Content/Card/Card.tsx
import { styled as styled16 } from "styled-components";

// src/ui/components/Content/Card/CardHeader.tsx
import { styled as styled12 } from "styled-components";
var CardHeader = styled12.header`
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

// src/ui/components/Content/Card/CardBody.tsx
import { styled as styled13 } from "styled-components";
var CardBody = styled13.div`
  padding: ${({ theme }) => theme.spacing[4]};
  flex: 1 1 auto;
`;

// src/ui/components/Content/Card/CardFooter.tsx
import { styled as styled14 } from "styled-components";
var CardFooter = styled14.footer`
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-top: 1px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
`;

// src/ui/components/Content/Card/CardTitle.tsx
import { styled as styled15 } from "styled-components";
var CardTitle = styled15.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
`;

// src/ui/components/Content/Card/Card.tsx
var StyledCard = styled16.div`
  display: flex;
  flex-direction: column;
  position: relative;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border-radius: ${({ theme }) => theme.radii.base};
  border: ${({ $bordered = true, theme }) => $bordered ? `1px solid ${theme.colors.border.default}` : "none"};
  box-shadow: ${({ $elevation = "sm", theme }) => theme.shadows[$elevation]};
  overflow: hidden;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
`;
var Card = Object.assign(StyledCard, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
  Title: CardTitle
});

// src/ui/components/Content/EmptyState/EmptyState.tsx
import { Icon as Icon4 } from "core-react/icons";
import "react";
import { styled as styled17 } from "styled-components";
import { jsx as jsx11, jsxs as jsxs3 } from "react/jsx-runtime";
var Container2 = styled17.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: ${({ theme }) => `${theme.spacing[8]} ${theme.spacing[4]}`};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px dashed ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg};
`;
var IconCircle = styled17.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.primary.subtle};
  color: ${({ theme }) => theme.colors.primary.base};
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var Heading = styled17.h4`
  margin: 0 0 ${({ theme }) => theme.spacing[1.5]} 0;
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
`;
var Description = styled17.p`
  margin: 0 0 ${({ theme }) => theme.spacing[4]} 0;
  max-width: 420px;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
`;
var EmptyState = ({
  icon = "folder-open-outline",
  title,
  description,
  action,
  children,
  ...rest
}) => {
  return /* @__PURE__ */ jsxs3(Container2, { ...rest, children: [
    icon && /* @__PURE__ */ jsx11(IconCircle, { children: /* @__PURE__ */ jsx11(Icon4, { name: icon, size: 28 }) }),
    /* @__PURE__ */ jsx11(Heading, { children: title }),
    description && /* @__PURE__ */ jsx11(Description, { children: description }),
    action && /* @__PURE__ */ jsx11("div", { children: action }),
    children
  ] });
};

// src/ui/components/Content/ListGroup/ListGroup.tsx
import { styled as styled19, css as css7 } from "styled-components";

// src/ui/components/Content/ListGroup/ListGroupItem.tsx
import { styled as styled18, css as css6 } from "styled-components";
var ListGroupItem = styled18.li.attrs((props) => ({
  as: props.as || (props.onClick ? "button" : "li")
}))`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[3.5]}`};
  text-decoration: none;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.body};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-top-width: 0;
  text-align: inherit;
  cursor: ${({ $action, onClick }) => $action || onClick ? "pointer" : "default"};
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:first-child {
    border-top-width: 1px;
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
  }

  &:last-child {
    border-bottom-left-radius: inherit;
    border-bottom-right-radius: inherit;
  }

  ${({ $action, onClick, theme }) => ($action || onClick) && css6`
      &:hover:not(:disabled) {
        background-color: ${theme.colors.background.surfaceHover};
      }
    `}

  ${({ $active, theme }) => $active && css6`
      z-index: 2;
      color: ${theme.colors.white};
      background-color: ${theme.colors.primary.base} !important;
      border-color: ${theme.colors.primary.base} !important;
    `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  }
`;

// src/ui/components/Content/ListGroup/ListGroup.tsx
var StyledListGroup = styled19.ul`
  display: flex;
  flex-direction: column;
  padding-left: 0;
  margin: 0;
  list-style: none;
  border-radius: ${({ $flush, theme }) => $flush ? "0" : theme.radii.base};

  ${({ $flush }) => $flush && css7`
      & > ${ListGroupItem} {
        border-width: 0 0 1px 0;
        border-radius: 0 !important;

        &:last-child {
          border-bottom-width: 0;
        }
      }
    `}
`;
var ListGroup = Object.assign(StyledListGroup, {
  Item: ListGroupItem
});

// src/ui/components/Content/MarkdownViewer.tsx
import { highlightExtension } from "core-ts";
import { Marked } from "marked";
import { Fragment, useMemo } from "react";
import { styled as styled20 } from "styled-components";
import { jsx as jsx12, jsxs as jsxs4 } from "react/jsx-runtime";
var parsers = /* @__PURE__ */ new Map();
var getParser = (breaks) => {
  let parser = parsers.get(breaks);
  if (!parser) {
    parser = new Marked({ gfm: true, breaks }, highlightExtension);
    parsers.set(breaks, parser);
  }
  return parser;
};
var parseMarkdown = (source, { breaks = false } = {}) => getParser(breaks).lexer(source);
var EXTERNAL_URL = /^(https?:|mailto:)/i;
var isSafeUrl = (url) => EXTERNAL_URL.test(url) || /^(\/(?!\/)|#|\.{0,2}\/)/.test(url);
var Prose = styled20.div`
  overflow-wrap: anywhere;
  line-height: ${({ theme }) => theme.typography.lineHeights?.relaxed ?? 1.6};

  > :first-child {
    margin-top: 0;
  }

  > :last-child {
    margin-bottom: 0;
  }

  p,
  ul,
  ol,
  pre,
  blockquote,
  table {
    margin: 0 0 ${({ theme }) => theme.spacing[2]};
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: ${({ theme }) => theme.spacing[3]} 0 ${({ theme }) => theme.spacing[1.5]};
    font-size: ${({ theme }) => theme.typography.sizes.base};
  }

  h1 {
    font-size: ${({ theme }) => theme.typography.sizes["2xl"]};
  }

  h2 {
    font-size: ${({ theme }) => theme.typography.sizes.xl};
  }

  h3 {
    font-size: ${({ theme }) => theme.typography.sizes.lg};
  }

  ul,
  ol {
    padding-left: ${({ theme }) => theme.spacing[5]};
  }

  li:has(> input[type='checkbox']) {
    margin-left: -${({ theme }) => theme.spacing[5]};
    list-style: none;
  }

  li > input[type='checkbox'] {
    margin-right: ${({ theme }) => theme.spacing[1.5]};
  }

  a {
    color: ${({ theme }) => theme.colors.primary.base};
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: ${({ theme }) => theme.radii.md};
  }

  blockquote {
    padding-left: ${({ theme }) => theme.spacing[3]};
    color: ${({ theme }) => theme.colors.text.muted};
    border-left: 3px solid ${({ theme }) => theme.colors.border.hover};
  }

  code {
    padding: 1px 4px;
    font-family: ${({ theme }) => theme.typography.fonts.mono};
    font-size: 0.9em;
    background-color: ${({ theme }) => theme.colors.background.surfaceActive};
    border-radius: ${({ theme }) => theme.radii.sm};
  }

  pre {
    padding: ${({ theme }) => theme.spacing[3]};
    overflow-x: auto;
    background-color: ${({ theme }) => theme.colors.background.surfaceActive};
    border-radius: ${({ theme }) => theme.radii.md};
  }

  pre code {
    padding: 0;
    background: none;
  }

  mark {
    padding: 0 2px;
    color: ${({ theme }) => theme.colors.warning.dark};
    background-color: ${({ theme }) => theme.colors.warning.subtle};
    border-radius: ${({ theme }) => theme.radii.sm};
  }

  table {
    display: block;
    overflow-x: auto;
    border-collapse: collapse;
  }

  th,
  td {
    padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
    border: 1px solid ${({ theme }) => theme.colors.border.default};
  }

  hr {
    margin: ${({ theme }) => theme.spacing[3]} 0;
    border: 0;
    border-top: 1px solid ${({ theme }) => theme.colors.border.default};
  }
`;
var renderMarkdownTokens = (tokens, options) => {
  const children = (inner, fallback) => inner ? renderMarkdownTokens(inner, options) : fallback;
  const renderListItem = (item, key) => {
    const hasCheckbox = item.tokens.some((token) => token.type === "checkbox");
    return /* @__PURE__ */ jsxs4("li", { children: [
      item.task && !hasCheckbox && /* @__PURE__ */ jsx12("input", { type: "checkbox", checked: item.checked === true, disabled: true, readOnly: true }),
      renderMarkdownTokens(item.tokens, options)
    ] }, key);
  };
  return tokens.map((token, key) => {
    switch (token.type) {
      case "space":
      case "def":
        return null;
      case "paragraph":
        return /* @__PURE__ */ jsx12("p", { children: children(token.tokens, token.text) }, key);
      case "heading": {
        const heading = token;
        const Heading2 = `h${Math.min(heading.depth + options.headingOffset, 6)}`;
        return /* @__PURE__ */ jsx12(Heading2, { children: children(heading.tokens, heading.text) }, key);
      }
      case "text": {
        const text = token;
        return /* @__PURE__ */ jsx12(Fragment, { children: children(text.tokens, text.text) }, key);
      }
      case "strong":
        return /* @__PURE__ */ jsx12("strong", { children: children(token.tokens) }, key);
      case "em":
        return /* @__PURE__ */ jsx12("em", { children: children(token.tokens) }, key);
      case "del":
        return /* @__PURE__ */ jsx12("del", { children: children(token.tokens) }, key);
      case "highlight":
        return /* @__PURE__ */ jsx12("mark", { children: children(token.tokens) }, key);
      case "codespan":
        return /* @__PURE__ */ jsx12("code", { children: token.text }, key);
      case "code": {
        const code = token;
        const lang = code.lang && /^[a-z0-9+#-]+$/i.test(code.lang) ? code.lang : void 0;
        return /* @__PURE__ */ jsx12("pre", { children: /* @__PURE__ */ jsx12("code", { className: lang ? `language-${lang}` : void 0, children: code.text }) }, key);
      }
      case "br":
        return /* @__PURE__ */ jsx12("br", {}, key);
      case "hr":
        return /* @__PURE__ */ jsx12("hr", {}, key);
      case "blockquote":
        return /* @__PURE__ */ jsx12("blockquote", { children: children(token.tokens) }, key);
      case "list": {
        const list = token;
        const List2 = list.ordered ? "ol" : "ul";
        return /* @__PURE__ */ jsx12(List2, { start: list.ordered && list.start !== 1 ? Number(list.start) : void 0, children: list.items.map(renderListItem) }, key);
      }
      case "checkbox":
        return /* @__PURE__ */ jsx12(
          "input",
          {
            type: "checkbox",
            checked: token.checked === true,
            disabled: true,
            readOnly: true
          },
          key
        );
      case "link": {
        const link = token;
        if (!isSafeUrl(link.href)) return /* @__PURE__ */ jsx12(Fragment, { children: children(link.tokens, link.text) }, key);
        const external = EXTERNAL_URL.test(link.href);
        return /* @__PURE__ */ jsx12(
          "a",
          {
            href: link.href,
            title: link.title ?? void 0,
            target: external ? options.linkTarget : void 0,
            rel: external ? "noopener noreferrer nofollow ugc" : void 0,
            children: children(link.tokens, link.text)
          },
          key
        );
      }
      case "image": {
        const image = token;
        if (!options.allowImages || !isSafeUrl(image.href))
          return /* @__PURE__ */ jsx12(Fragment, { children: image.text }, key);
        return /* @__PURE__ */ jsx12("img", { src: image.href, alt: image.text, title: image.title ?? void 0, loading: "lazy" }, key);
      }
      case "table": {
        const table = token;
        return /* @__PURE__ */ jsxs4("table", { children: [
          /* @__PURE__ */ jsx12("thead", { children: /* @__PURE__ */ jsx12("tr", { children: table.header.map((cell, index) => /* @__PURE__ */ jsx12("th", { style: cell.align ? { textAlign: cell.align } : void 0, children: renderMarkdownTokens(cell.tokens, options) }, index)) }) }),
          /* @__PURE__ */ jsx12("tbody", { children: table.rows.map((row, rowIndex) => /* @__PURE__ */ jsx12("tr", { children: row.map((cell, index) => /* @__PURE__ */ jsx12("td", { style: cell.align ? { textAlign: cell.align } : void 0, children: renderMarkdownTokens(cell.tokens, options) }, index)) }, rowIndex)) })
        ] }, key);
      }
      // HTML brut et jetons inconnus : affichés comme du texte, jamais interprétés
      default:
        return /* @__PURE__ */ jsx12(Fragment, { children: "text" in token && typeof token.text === "string" ? token.text : token.raw }, key);
    }
  });
};
var useMarkdown = (source, { allowImages = false, headingOffset = 0, breaks = false, linkTarget = "_blank" } = {}) => useMemo(
  () => renderMarkdownTokens(parseMarkdown(source, { breaks }), { allowImages, headingOffset, linkTarget }),
  [source, allowImages, headingOffset, breaks, linkTarget]
);
var MarkdownViewer = ({ children, className, ...options }) => /* @__PURE__ */ jsx12(Prose, { className, children: useMarkdown(children, options) });
var MarkdownContent = ({ headingOffset = 2, breaks = true, ...props }) => /* @__PURE__ */ jsx12(MarkdownViewer, { headingOffset, breaks, ...props });

// src/ui/components/Content/StatCard/StatCard.tsx
import { styled as styled22 } from "styled-components";

// src/icons/Icon.tsx
import { styled as styled21, css as css8, keyframes } from "styled-components";
import { useUI as useUI3 } from "core-react";

// src/icons/generated/dsIcons.ts
var DS_ICONS = {
  "account": "M12 3.984Q13.641 3.984 14.813 5.156Q15.984 6.328 15.984 7.992Q15.984 9.656 14.813 10.828Q13.641 12 12 12Q10.359 12 9.188 10.828Q8.016 9.656 8.016 7.992Q8.016 6.328 9.188 5.156Q10.359 3.984 12 3.984ZM12 14.016Q14.156 14.016 16.008 14.555Q17.859 15.094 18.938 16.008Q20.016 16.922 20.016 18L20.016 20.016L3.984 20.016L3.984 18Q3.984 16.922 5.063 16.008Q6.141 15.094 7.992 14.555Q9.844 14.016 12 14.016Z",
  "account-edit-outline": "M2.016 17.016L2.016 20.016L9.984 20.016L9.984 18.094L3.891 18.094L3.891 17.016Q3.891 16.688 4.828 16.172Q5.766 15.656 7.078 15.281Q8.625 14.906 10.031 14.906Q11.438 14.906 12.844 15.281L14.344 13.781Q12.234 13.031 9.984 12.984Q8.531 12.984 6.75 13.453Q4.734 13.969 3.469 14.766Q2.016 15.75 2.016 17.016ZM9.984 3.984Q8.344 3.984 7.172 5.156Q6 6.328 6 7.992Q6 9.656 7.172 10.828Q8.344 12 10.008 12Q11.672 12 12.844 10.828Q14.016 9.656 14.016 7.992Q14.016 6.328 12.844 5.156Q11.672 3.984 9.984 3.984ZM9.984 9.984Q9.188 9.984 8.602 9.398Q8.016 8.813 8.016 7.992Q8.016 7.172 8.602 6.586Q9.188 6 10.008 6Q10.828 6 11.414 6.586Q12 7.172 12 7.992Q12 8.813 11.414 9.398Q10.828 9.984 9.984 9.984ZM21.703 13.359L20.719 14.344L18.656 12.328L19.641 11.344Q19.828 11.203 20.039 11.203Q20.25 11.203 20.438 11.344L21.703 12.609Q21.844 12.797 21.844 13.031Q21.844 13.266 21.703 13.406L21.703 13.359ZM12 18.938L18.047 12.891L20.109 14.859L14.109 20.953L12 20.953L12 18.938Z",
  "account-group-outline": "M12 5.016Q10.547 5.016 9.516 6.023Q8.484 7.031 8.484 8.484Q8.484 9.938 9.516 10.969Q10.547 12 12 12Q13.453 12 14.484 10.969Q15.516 9.938 15.516 8.484Q15.516 7.031 14.484 6.023Q13.453 5.016 12 5.016ZM12 6.984Q12.609 6.984 13.055 7.43Q13.5 7.875 13.5 8.508Q13.5 9.141 13.055 9.563Q12.609 9.984 12 9.984Q11.391 9.984 10.945 9.563Q10.5 9.141 10.5 8.508Q10.5 7.875 10.945 7.43Q11.391 6.984 12 6.984ZM5.484 8.016Q4.453 8.016 3.727 8.742Q3 9.469 3 10.5Q3 11.203 3.352 11.766Q3.703 12.328 4.289 12.656Q4.875 12.984 5.508 12.984Q6.141 12.984 6.703 12.68Q7.266 12.375 7.641 11.813Q6.516 10.359 6.516 8.484L6.516 8.203Q6.047 8.016 5.484 8.016ZM18.516 8.016Q17.953 8.016 17.484 8.203L17.484 8.484Q17.484 10.359 16.359 11.813Q16.547 12.047 16.805 12.305Q17.063 12.563 17.297 12.703Q17.859 12.984 18.492 12.984Q19.125 12.984 19.711 12.656Q20.297 12.328 20.648 11.766Q21 11.203 21 10.5Q21 9.469 20.273 8.742Q19.547 8.016 18.516 8.016ZM12 14.016Q10.688 14.016 9.141 14.391Q7.406 14.813 6.281 15.563Q5.016 16.406 5.016 17.484L5.016 18.984L18.984 18.984L18.984 17.484Q18.984 16.406 17.719 15.563Q16.594 14.813 14.859 14.391Q13.313 14.016 12 14.016ZM4.688 14.531Q2.953 14.766 1.641 15.469Q0 16.313 0 17.484L0 18.984L3 18.984L3 17.063Q3 15.656 4.688 14.531ZM19.313 14.531Q21 15.656 21 17.063L21 18.984L24 18.984L24 17.484Q24 16.313 22.359 15.469Q21.047 14.766 19.313 14.531ZM12 15.984Q13.078 15.984 14.297 16.313Q15.422 16.594 16.219 17.016L7.781 17.016Q8.578 16.594 9.703 16.313Q10.922 15.984 12 15.984Z",
  "account-outline": "M12 3.984Q13.641 3.984 14.813 5.156Q15.984 6.328 15.984 7.992Q15.984 9.656 14.813 10.828Q13.641 12 12 12Q10.359 12 9.188 10.828Q8.016 9.656 8.016 7.992Q8.016 6.328 9.188 5.156Q10.359 3.984 12 3.984ZM12 6Q11.156 6 10.57 6.586Q9.984 7.172 9.984 7.992Q9.984 8.813 10.57 9.398Q11.156 9.984 12 9.984Q12.844 9.984 13.43 9.398Q14.016 8.813 14.016 7.992Q14.016 7.172 13.43 6.586Q12.844 6 12 6ZM12 12.984Q13.5 12.984 15.281 13.453Q17.297 13.969 18.516 14.766Q20.016 15.75 20.016 17.016L20.016 20.016L3.984 20.016L3.984 17.016Q3.984 15.75 5.484 14.766Q6.703 13.969 8.719 13.453Q10.5 12.984 12 12.984ZM12 14.906Q10.594 14.906 9.094 15.281Q7.781 15.656 6.844 16.172Q5.906 16.688 5.906 17.016L5.906 18.094L18.094 18.094L18.094 17.016Q18.094 16.688 17.156 16.172Q16.219 15.656 14.906 15.281Q13.406 14.906 12 14.906Z",
  "account-plus-outline": "M15 3.984Q13.359 3.984 12.188 5.156Q11.016 6.328 11.016 7.992Q11.016 9.656 12.188 10.828Q13.359 12 15 12Q16.641 12 17.813 10.828Q18.984 9.656 18.984 7.992Q18.984 6.328 17.813 5.156Q16.641 3.984 15 3.984ZM15 5.906Q15.891 5.906 16.5 6.516Q17.109 7.125 17.109 7.992Q17.109 8.859 16.5 9.469Q15.891 10.078 15 10.078Q14.109 10.078 13.5 9.469Q12.891 8.859 12.891 7.992Q12.891 7.125 13.5 6.516Q14.109 5.906 15 5.906ZM3.984 6.984L3.984 9.984L0.984 9.984L0.984 12L3.984 12L3.984 15L6 15L6 12L9 12L9 9.984L6 9.984L6 6.984L3.984 6.984ZM15 12.984Q13.5 12.984 11.719 13.453Q9.703 13.969 8.484 14.766Q6.984 15.75 6.984 17.016L6.984 20.016L23.016 20.016L23.016 17.016Q23.016 15.75 21.516 14.766Q20.297 13.969 18.281 13.453Q16.5 12.984 15 12.984ZM15 14.906Q16.406 14.906 17.906 15.281Q19.219 15.656 20.156 16.172Q21.094 16.688 21.094 17.016L21.094 18.094L8.906 18.094L8.906 17.016Q8.906 16.688 9.844 16.172Q10.781 15.656 12.094 15.281Q13.594 14.906 15 14.906Z",
  "account-search-outline": "M9.984 12.984Q9.422 13.969 9.188 14.953Q7.922 15.047 6.609 15.422Q5.484 15.797 4.688 16.242Q3.891 16.688 3.891 17.016L3.891 18.094L9.188 18.094Q9.422 19.078 9.984 20.016L2.016 20.016L2.016 17.016Q2.016 15.75 3.469 14.766Q4.734 13.969 6.75 13.453Q8.531 12.984 9.984 12.984ZM9.984 3.984Q11.672 3.984 12.844 5.156Q14.016 6.328 14.016 8.016Q14.016 9.328 13.172 10.453Q11.906 10.922 10.922 11.906L9.984 12Q8.344 12 7.172 10.828Q6 9.656 6 7.992Q6 6.328 7.172 5.156Q8.344 3.984 9.984 3.984ZM9.984 5.906Q9.141 5.906 8.531 6.516Q7.922 7.125 7.922 7.992Q7.922 8.859 8.531 9.469Q9.141 10.078 10.008 10.078Q10.875 10.078 11.484 9.469Q12.094 8.859 12.094 7.992Q12.094 7.125 11.484 6.516Q10.875 5.906 9.984 5.906ZM15.516 12Q17.391 12 18.703 13.313Q20.016 14.625 20.016 16.5Q20.016 17.813 19.313 18.891L22.406 21.984L21 23.391L17.859 20.297Q16.781 21 15.516 21Q13.641 21 12.328 19.688Q11.016 18.375 11.016 16.5Q11.016 14.625 12.328 13.313Q13.641 12 15.516 12ZM15.516 14.016Q14.484 14.016 13.734 14.742Q12.984 15.469 12.984 16.5Q12.984 17.531 13.734 18.258Q14.484 18.984 15.516 18.984Q16.547 18.984 17.273 18.258Q18 17.531 18 16.5Q18 15.469 17.273 14.742Q16.547 14.016 15.516 14.016Z",
  "airplane": "M20.578 3.891Q21 4.359 21 4.969Q21 5.578 20.578 6.047L16.688 9.938L18.797 19.125L17.391 20.531L13.5 13.078L9.609 17.016L9.938 19.453L8.906 20.531L7.125 17.344L3.938 15.563L5.016 14.484L7.5 14.859L11.391 11.016L3.938 7.078L5.344 5.672L14.531 7.781L18.422 3.891Q18.844 3.469 19.5 3.469Q20.156 3.469 20.578 3.891Z",
  "alert": "M12.984 14.016L11.016 14.016L11.016 9L12.984 9L12.984 14.016ZM12.984 18L11.016 18L11.016 15.984L12.984 15.984L12.984 18ZM0.984 21L23.016 21L12 2.016L0.984 21Z",
  "alert-circle": "M12.984 12.984L11.016 12.984L11.016 6.984L12.984 6.984L12.984 12.984ZM12.984 17.016L11.016 17.016L11.016 15L12.984 15L12.984 17.016ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016Z",
  "alert-circle-outline": "M11.016 15L12.984 15L12.984 17.016L11.016 17.016L11.016 15ZM11.016 6.984L12.984 6.984L12.984 12.984L11.016 12.984L11.016 6.984ZM12 2.016Q9.281 2.016 6.984 3.352Q4.688 4.688 3.352 6.984Q2.016 9.281 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016ZM12 20.016Q9.844 20.016 7.992 18.938Q6.141 17.859 5.063 16.008Q3.984 14.156 3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Q14.156 3.984 16.008 5.063Q17.859 6.141 18.938 7.992Q20.016 9.844 20.016 12Q20.016 14.156 18.938 16.008Q17.859 17.859 16.008 18.938Q14.156 20.016 12 20.016Z",
  "alert-octagon-outline": "M8.25 3L3 8.25L3 15.75L8.25 21L15.75 21L21 15.75L21 8.25L15.75 3L8.25 3ZM9.094 5.016L14.906 5.016L18.984 9.094L18.984 14.906L14.906 18.984L9.094 18.984L5.016 14.906L5.016 9.094L9.094 5.016ZM11.016 15L12.984 15L12.984 17.016L11.016 17.016L11.016 15ZM11.016 6.984L12.984 6.984L12.984 12.984L11.016 12.984L11.016 6.984Z",
  "alert-outline": "M12 2.016L0.984 21L23.016 21L12 2.016ZM12 6L19.547 18.984L4.453 18.984L12 6ZM11.016 9.984L11.016 14.016L12.984 14.016L12.984 9.984L11.016 9.984ZM11.016 15.984L11.016 18L12.984 18L12.984 15.984L11.016 15.984Z",
  "archive": "M3 3L21 3L21 6.984L3 6.984L3 3ZM3.984 8.016L20.016 8.016L20.016 21L3.984 21L3.984 8.016ZM9.516 11.016Q9.281 11.016 9.141 11.156Q9 11.297 9 11.484L9 12.984L15 12.984L15 11.484Q15 11.297 14.859 11.156Q14.719 11.016 14.484 11.016L9.516 11.016Z",
  "archive-arrow-down-outline": "M20.016 21L3.984 21L3.984 9.984L6 9.984L6 18.984L18 18.984L18 9.984L20.016 9.984L20.016 21ZM3 3L21 3L21 9L3 9L3 3ZM5.016 5.016L5.016 6.984L18.984 6.984L18.984 5.016L5.016 5.016ZM10.5 11.016L10.5 14.016L8.016 14.016L12 18L15.984 14.016L13.5 14.016L13.5 11.016L10.5 11.016Z",
  "archive-outline": "M20.016 21L3.984 21L3.984 9.984L6 9.984L6 18.984L18 18.984L18 9.984L20.016 9.984L20.016 21ZM3 3L21 3L21 9L3 9L3 3ZM9.516 11.016L14.484 11.016Q14.719 11.016 14.859 11.156Q15 11.297 15 11.484L15 12.984L9 12.984L9 11.484Q9 11.297 9.141 11.156Q9.281 11.016 9.516 11.016ZM5.016 5.016L5.016 6.984L18.984 6.984L18.984 5.016L5.016 5.016Z",
  "arrow-down": "M11.016 3.984L12.984 3.984L12.984 15.984L18.516 10.5L19.922 11.906L12 19.828L4.078 11.906L5.484 10.5L11.016 15.984L11.016 3.984Z",
  "arrow-left": "M20.016 11.016L20.016 12.984L8.016 12.984L13.5 18.516L12.094 19.922L4.172 12L12.094 4.078L13.5 5.484L8.016 11.016L20.016 11.016Z",
  "arrow-right": "M3.984 11.016L3.984 12.984L15.984 12.984L10.5 18.516L11.906 19.922L19.828 12L11.906 4.078L10.5 5.484L15.984 11.016L3.984 11.016Z",
  "arrow-up": "M12.984 20.016L11.016 20.016L11.016 8.016L5.484 13.5L4.078 12.094L12 4.172L19.922 12.094L18.516 13.5L12.984 8.016L12.984 20.016Z",
  "attachment": "M7.5 18Q6.422 18 5.414 17.578Q4.406 17.156 3.633 16.383Q2.859 15.609 2.438 14.602Q2.016 13.594 2.016 12.516Q2.016 11.016 2.742 9.75Q3.469 8.484 4.734 7.734Q6 6.984 7.5 6.984L18 6.984Q19.641 6.984 20.813 8.156Q21.984 9.328 21.984 10.992Q21.984 12.656 20.813 13.828Q19.641 15 18 15L9.516 15Q8.484 15 7.734 14.273Q6.984 13.547 6.984 12.516Q6.984 11.484 7.734 10.734Q8.484 9.984 9.516 9.984L17.016 9.984L17.016 11.484L9.516 11.484Q9.094 11.484 8.789 11.789Q8.484 12.094 8.484 12.516Q8.484 12.938 8.789 13.219Q9.094 13.5 9.516 13.5L18 13.5Q19.031 13.5 19.758 12.773Q20.484 12.047 20.484 11.016Q20.484 9.984 19.758 9.234Q19.031 8.484 18 8.484L7.5 8.484Q5.859 8.484 4.688 9.656Q3.516 10.828 3.516 12.492Q3.516 14.156 4.688 15.328Q5.859 16.5 7.5 16.5L17.016 16.5L17.016 18L7.5 18Z",
  "backup-restore": "M12 3Q9.563 3 7.5 4.219Q5.438 5.438 4.219 7.5Q3 9.563 3 12L0 12L3.984 15.984L8.016 12L5.016 12Q5.016 10.078 5.953 8.484Q6.891 6.891 8.484 5.953Q10.078 5.016 12 5.016Q13.922 5.016 15.516 5.953Q17.109 6.891 18.047 8.484Q18.984 10.078 18.984 12Q18.984 13.922 18.047 15.516Q17.109 17.109 15.516 18.047Q13.922 18.984 12 18.984Q9.797 18.984 7.922 17.719L6.516 19.125Q8.953 21 12 21Q14.438 21 16.5 19.781Q18.563 18.563 19.781 16.5Q21 14.438 21 12Q21 9.563 19.781 7.5Q18.563 5.438 16.5 4.219Q14.438 3 12 3ZM14.016 12Q14.016 11.156 13.43 10.57Q12.844 9.984 12 9.984Q11.156 9.984 10.57 10.57Q9.984 11.156 9.984 12Q9.984 12.844 10.57 13.43Q11.156 14.016 12 14.016Q12.844 14.016 13.43 13.43Q14.016 12.844 14.016 12Z",
  "bell": "M21 18.984L21 20.016L3 20.016L3 18.984L5.016 17.016L5.016 11.016Q5.016 8.672 6.398 6.82Q7.781 4.969 9.984 4.313L9.984 3.984Q9.984 3.188 10.57 2.602Q11.156 2.016 12 2.016Q12.844 2.016 13.43 2.602Q14.016 3.188 14.016 3.984L14.016 4.313Q16.219 4.969 17.602 6.82Q18.984 8.672 18.984 11.016L18.984 17.016L21 18.984ZM14.016 21Q14.016 21.844 13.43 22.43Q12.844 23.016 12 23.016Q11.156 23.016 10.57 22.43Q9.984 21.844 9.984 21L14.016 21Z",
  "bell-alert-outline": "M12 2.016Q11.156 2.016 10.57 2.602Q9.984 3.188 9.984 3.984L9.984 4.313Q7.828 4.922 6.422 6.773Q5.016 8.625 5.016 11.016L5.016 17.016L3 18.984L3 20.016L21 20.016L21 18.984L18.984 17.016L18.984 11.016Q18.984 8.625 17.578 6.773Q16.172 4.922 14.016 4.313L14.016 3.984Q14.016 3.188 13.43 2.602Q12.844 2.016 12 2.016ZM12 6Q13.359 6 14.508 6.68Q15.656 7.359 16.336 8.508Q17.016 9.656 17.016 11.016L17.016 18L6.984 18L6.984 11.016Q6.984 9.656 7.664 8.508Q8.344 7.359 9.492 6.68Q10.641 6 12 6ZM21 6.984L21 12.984L23.016 12.984L23.016 6.984L21 6.984ZM21 15L21 17.016L23.016 17.016L23.016 15L21 15ZM9.984 21Q9.984 21.844 10.57 22.43Q11.156 23.016 12 23.016Q12.844 23.016 13.43 22.43Q14.016 21.844 14.016 21L9.984 21Z",
  "bell-outline": "M9.984 21L14.016 21Q14.016 21.844 13.43 22.43Q12.844 23.016 12 23.016Q11.156 23.016 10.57 22.43Q9.984 21.844 9.984 21ZM21 18.984L21 20.016L3 20.016L3 18.984L5.016 17.016L5.016 11.016Q5.016 8.672 6.375 6.82Q7.734 4.969 9.984 4.313L9.984 3.984Q9.984 3.188 10.57 2.602Q11.156 2.016 12 2.016Q12.844 2.016 13.43 2.602Q14.016 3.188 14.016 3.984L14.016 4.313Q16.266 4.969 17.625 6.82Q18.984 8.672 18.984 11.016L18.984 17.016L21 18.984ZM17.016 11.016Q17.016 9.609 16.336 8.461Q15.656 7.313 14.508 6.656Q13.359 6 12 6Q10.641 6 9.492 6.656Q8.344 7.313 7.664 8.461Q6.984 9.609 6.984 11.016L6.984 18L17.016 18L17.016 11.016Z",
  "bike": "M5.016 20.484Q3.563 20.484 2.531 19.477Q1.5 18.469 1.5 17.016Q1.5 15.563 2.531 14.531Q3.563 13.5 5.016 13.5Q6.469 13.5 7.477 14.531Q8.484 15.563 8.484 17.016Q8.484 18.469 7.477 19.477Q6.469 20.484 5.016 20.484ZM5.016 12Q3.656 12 2.508 12.68Q1.359 13.359 0.68 14.508Q0 15.656 0 17.016Q0 18.375 0.68 19.523Q1.359 20.672 2.508 21.328Q3.656 21.984 5.016 21.984Q6.375 21.984 7.523 21.328Q8.672 20.672 9.328 19.523Q9.984 18.375 9.984 17.016Q9.984 15.656 9.328 14.508Q8.672 13.359 7.523 12.68Q6.375 12 5.016 12ZM14.813 9.984L18.984 9.984L18.984 8.203L15.797 8.203L13.875 4.922Q13.641 4.547 13.242 4.313Q12.844 4.078 12.422 4.078Q11.672 4.078 11.203 4.594L7.5 8.297Q6.984 8.813 6.984 9.516Q6.984 10.453 7.828 10.969L11.203 12.984L11.203 18L12.984 18L12.984 11.484L10.734 9.844L13.078 7.5L14.813 9.984ZM18.984 20.484Q17.531 20.484 16.523 19.477Q15.516 18.469 15.516 17.016Q15.516 15.563 16.523 14.531Q17.531 13.5 18.984 13.5Q20.438 13.5 21.469 14.531Q22.5 15.563 22.5 17.016Q22.5 18.469 21.469 19.477Q20.438 20.484 18.984 20.484ZM18.984 12Q17.625 12 16.477 12.68Q15.328 13.359 14.672 14.508Q14.016 15.656 14.016 17.016Q14.016 18.375 14.672 19.523Q15.328 20.672 16.477 21.328Q17.625 21.984 18.984 21.984Q20.344 21.984 21.492 21.328Q22.641 20.672 23.32 19.523Q24 18.375 24 17.016Q24 15.656 23.32 14.508Q22.641 13.359 21.492 12.68Q20.344 12 18.984 12ZM15.984 4.781Q16.734 4.781 17.273 4.266Q17.813 3.75 17.813 3Q17.813 2.25 17.273 1.734Q16.734 1.219 15.984 1.219Q15.234 1.219 14.719 1.734Q14.203 2.25 14.203 3Q14.203 3.75 14.719 4.266Q15.234 4.781 15.984 4.781Z",
  "book": "M18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 3.984Q20.016 3.188 19.43 2.602Q18.844 2.016 18 2.016L12 2.016L12 9L9.516 7.5L6.984 9L6.984 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Z",
  "book-lock-outline": "M12.984 20.719Q12.984 21.375 13.266 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 3.984Q3.984 3.188 4.57 2.602Q5.156 2.016 6 2.016L18 2.016Q18.844 2.016 19.43 2.602Q20.016 3.188 20.016 3.984L20.016 10.125Q19.5 9.984 19.008 9.984Q18.516 9.984 18 10.125L18 3.984L12.984 3.984L12.984 12L10.5 9.75L8.016 12L8.016 3.984L6 3.984L6 20.016L12.984 20.016L12.984 20.719ZM23.016 17.297L23.016 20.813Q23.016 21.281 22.617 21.633Q22.219 21.984 21.703 21.984L16.219 21.984Q15.75 21.984 15.375 21.609Q15 21.234 15 20.719L15 17.203Q15 16.734 15.375 16.359Q15.75 15.984 16.219 15.984L16.219 14.484Q16.219 13.453 17.063 12.727Q17.906 12 18.984 12Q20.063 12 20.93 12.727Q21.797 13.453 21.797 14.484L21.797 15.984Q22.266 15.984 22.641 16.383Q23.016 16.781 23.016 17.297ZM20.484 14.484Q20.484 13.922 20.063 13.57Q19.641 13.219 19.008 13.219Q18.375 13.219 17.93 13.57Q17.484 13.922 17.484 14.484L17.484 15.984L20.484 15.984L20.484 14.484Z",
  "book-open-outline": "M21 3.984L3 3.984Q2.156 3.984 1.57 4.57Q0.984 5.156 0.984 6L0.984 18.984Q0.984 19.828 1.57 20.414Q2.156 21 3 21L21 21Q21.844 21 22.43 20.414Q23.016 19.828 23.016 18.984L23.016 6Q23.016 5.156 22.43 4.57Q21.844 3.984 21 3.984ZM3 18.984L3 6L11.016 6L11.016 18.984L3 18.984ZM21 18.984L12.984 18.984L12.984 6L21 6L21 18.984ZM14.016 9.516L20.016 9.516L20.016 11.016L14.016 11.016L14.016 9.516ZM14.016 12L20.016 12L20.016 13.5L14.016 13.5L14.016 12ZM14.016 14.484L20.016 14.484L20.016 15.984L14.016 15.984L14.016 14.484Z",
  "book-outline": "M18 2.016Q18.844 2.016 19.43 2.602Q20.016 3.188 20.016 3.984L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 3.984Q3.984 3.188 4.57 2.602Q5.156 2.016 6 2.016L18 2.016ZM18 3.984L12.984 3.984L12.984 12L10.5 9.75L8.016 12L8.016 3.984L6 3.984L6 20.016L18 20.016L18 3.984Z",
  "bookmark": "M17.016 3L6.984 3Q6.188 3 5.602 3.586Q5.016 4.172 5.016 5.016L5.016 21L12 18L18.984 21L18.984 5.016Q18.984 4.172 18.398 3.586Q17.813 3 17.016 3Z",
  "bookmark-outline": "M17.016 18L12 15.797L6.984 18L6.984 5.016L17.016 5.016L17.016 18ZM17.016 3L6.984 3Q6.188 3 5.602 3.586Q5.016 4.172 5.016 5.016L5.016 21L12 18L18.984 21L18.984 5.016Q18.984 4.172 18.398 3.586Q17.813 3 17.016 3Z",
  "bullhorn-outline": "M12 8.016L3.984 8.016Q3.188 8.016 2.602 8.602Q2.016 9.188 2.016 9.984L2.016 14.016Q2.016 14.813 2.602 15.398Q3.188 15.984 3.984 15.984L5.016 15.984L5.016 20.016Q5.016 20.438 5.297 20.719Q5.578 21 6 21L8.016 21Q8.438 21 8.719 20.719Q9 20.438 9 20.016L9 15.984L12 15.984L17.016 20.016L17.016 3.984L12 8.016ZM15 15.609L12.984 14.016L3.984 14.016L3.984 9.984L12.984 9.984L15 8.391L15 15.609ZM21.516 12Q21.516 13.266 20.836 14.367Q20.156 15.469 18.984 15.984L18.984 8.016Q20.156 8.578 20.836 9.656Q21.516 10.734 21.516 12Z",
  "calendar": "M18.984 18.984L5.016 18.984L5.016 8.016L18.984 8.016L18.984 18.984ZM15.984 0.984L15.984 3L8.016 3L8.016 0.984L6 0.984L6 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3L18 3L18 0.984L15.984 0.984ZM17.016 12L12 12L12 17.016L17.016 17.016L17.016 12Z",
  "calendar-arrow-right": "M18.984 3L18 3L18 0.984L15.984 0.984L15.984 3L8.016 3L8.016 0.984L6 0.984L6 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3ZM18.984 18.984L5.016 18.984L5.016 8.016L18.984 8.016L18.984 18.984ZM12 17.016L12 15L8.016 15L8.016 12L12 12L12 9.984L15.984 13.5L12 17.016Z",
  "calendar-clock": "M15 12.984L16.5 12.984L16.5 15.797L18.938 17.25L18.188 18.516L15 16.688L15 12.984ZM18.984 8.016L5.016 8.016L5.016 18.984L9.656 18.984Q9 17.578 9 15.984Q9 14.109 9.938 12.492Q10.875 10.875 12.492 9.938Q14.109 9 15.984 9Q17.578 9 18.984 9.656L18.984 8.016ZM5.016 21Q4.172 21 3.586 20.414Q3 19.828 3 18.984L3 5.016Q3 4.172 3.586 3.586Q4.172 3 5.016 3L6 3L6 0.984L8.016 0.984L8.016 3L15.984 3L15.984 0.984L18 0.984L18 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 11.109Q21.938 12.047 22.477 13.313Q23.016 14.578 23.016 15.984Q23.016 17.906 22.055 19.5Q21.094 21.094 19.5 22.055Q17.906 23.016 15.984 23.016Q14.578 23.016 13.313 22.477Q12.047 21.938 11.109 21L5.016 21ZM15.984 11.156Q14.672 11.156 13.57 11.813Q12.469 12.469 11.813 13.57Q11.156 14.672 11.156 15.984Q11.156 17.297 11.813 18.422Q12.469 19.547 13.57 20.203Q14.672 20.859 15.984 20.859Q16.969 20.859 17.859 20.484Q18.75 20.109 19.43 19.43Q20.109 18.75 20.484 17.859Q20.859 16.969 20.859 15.984Q20.859 14.672 20.203 13.57Q19.547 12.469 18.422 11.813Q17.297 11.156 15.984 11.156Z",
  "calendar-today": "M6.984 9.984L12 9.984L12 15L6.984 15L6.984 9.984ZM18.984 18.984L5.016 18.984L5.016 8.016L18.984 8.016L18.984 18.984ZM18.984 3L18 3L18 0.984L15.984 0.984L15.984 3L8.016 3L8.016 0.984L6 0.984L6 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3Z",
  "calendar-week": "M6 0.984L8.016 0.984L8.016 3L15.984 3L15.984 0.984L18 0.984L18 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 18.984Q21 19.828 20.414 20.414Q19.828 21 18.984 21L5.016 21Q4.172 21 3.586 20.414Q3 19.828 3 18.984L3 5.016Q3 4.172 3.586 3.586Q4.172 3 5.016 3L6 3L6 0.984ZM5.016 8.016L5.016 18.984L18.984 18.984L18.984 8.016L5.016 8.016ZM6.984 9.984L17.016 9.984L17.016 12L6.984 12L6.984 9.984Z",
  "camera": "M3.984 3.984L6.984 3.984L9 2.016L15 2.016L17.016 3.984L20.016 3.984Q20.813 3.984 21.398 4.57Q21.984 5.156 21.984 6L21.984 18Q21.984 18.844 21.398 19.43Q20.813 20.016 20.016 20.016L3.984 20.016Q3.188 20.016 2.602 19.43Q2.016 18.844 2.016 18L2.016 6Q2.016 5.156 2.602 4.57Q3.188 3.984 3.984 3.984ZM12 6.984Q10.641 6.984 9.492 7.664Q8.344 8.344 7.664 9.492Q6.984 10.641 6.984 12Q6.984 13.359 7.664 14.508Q8.344 15.656 9.492 16.336Q10.641 17.016 12 17.016Q13.359 17.016 14.508 16.336Q15.656 15.656 16.336 14.508Q17.016 13.359 17.016 12Q17.016 10.641 16.336 9.492Q15.656 8.344 14.508 7.664Q13.359 6.984 12 6.984ZM12 9Q13.266 9 14.133 9.867Q15 10.734 15 12Q15 13.266 14.133 14.133Q13.266 15 12 15Q10.734 15 9.867 14.133Q9 13.266 9 12Q9 10.734 9.867 9.867Q10.734 9 12 9Z",
  "camera-iris": "M13.734 15L9.844 21.75Q10.969 21.984 12 21.984Q13.781 21.984 15.398 21.398Q17.016 20.813 18.328 19.734L14.672 13.406L13.734 15ZM2.438 15Q3.141 17.203 4.734 18.867Q6.328 20.531 8.438 21.328L12.141 15L2.438 15ZM8.531 12L4.641 5.25Q3.375 6.563 2.695 8.32Q2.016 10.078 2.016 12Q2.016 12.984 2.203 14.016L9.703 14.016L8.531 12ZM21.797 9.984L14.297 9.984L19.359 18.75Q20.625 17.391 21.305 15.656Q21.984 13.922 21.984 12Q21.984 10.969 21.797 9.984ZM21.563 9Q20.859 6.797 19.266 5.133Q17.672 3.469 15.563 2.672L11.859 9L21.563 9ZM9.422 10.5L14.156 2.25Q13.031 2.016 12 2.016Q10.219 2.016 8.602 2.602Q6.984 3.188 5.672 4.266L9.328 10.594L9.422 10.5Z",
  "camera-outline": "M20.016 3.984L16.828 3.984L15 2.016L9 2.016L7.172 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 6Q21.984 5.156 21.398 4.57Q20.813 3.984 20.016 3.984ZM20.016 18L3.984 18L3.984 6L8.063 6L9.891 3.984L14.109 3.984L15.938 6L20.016 6L20.016 18ZM12 6.984Q10.641 6.984 9.492 7.664Q8.344 8.344 7.664 9.492Q6.984 10.641 6.984 12Q6.984 13.359 7.664 14.508Q8.344 15.656 9.492 16.336Q10.641 17.016 12 17.016Q13.359 17.016 14.508 16.336Q15.656 15.656 16.336 14.508Q17.016 13.359 17.016 12Q17.016 10.641 16.336 9.492Q15.656 8.344 14.508 7.664Q13.359 6.984 12 6.984ZM12 15Q10.734 15 9.867 14.133Q9 13.266 9 12Q9 10.734 9.867 9.867Q10.734 9 12 9Q13.266 9 14.133 9.867Q15 10.734 15 12Q15 13.266 14.133 14.133Q13.266 15 12 15Z",
  "cancel": "M12 2.016Q14.719 2.016 17.016 3.352Q19.313 4.688 20.648 6.984Q21.984 9.281 21.984 12Q21.984 14.719 20.648 17.016Q19.313 19.313 17.016 20.648Q14.719 21.984 12 21.984Q9.281 21.984 6.984 20.648Q4.688 19.313 3.352 17.016Q2.016 14.719 2.016 12Q2.016 9.281 3.352 6.984Q4.688 4.688 6.984 3.352Q9.281 2.016 12 2.016ZM12 3.984Q9.094 3.984 7.078 5.719L18.281 16.922Q20.016 14.531 20.016 12Q20.016 9.844 18.938 7.992Q17.859 6.141 16.008 5.063Q14.156 3.984 12 3.984ZM16.922 18.281L5.719 7.078Q3.984 9.094 3.984 12Q3.984 14.156 5.063 16.008Q6.141 17.859 7.992 18.938Q9.844 20.016 12 20.016Q14.906 20.016 16.922 18.281Z",
  "cellphone": "M17.016 18.984L6.984 18.984L6.984 5.016L17.016 5.016L17.016 18.984ZM17.016 0.984L6.984 0.984Q6.188 0.984 5.602 1.57Q5.016 2.156 5.016 3L5.016 21Q5.016 21.844 5.602 22.43Q6.188 23.016 6.984 23.016L17.016 23.016Q17.813 23.016 18.398 22.43Q18.984 21.844 18.984 21L18.984 3Q18.984 2.156 18.398 1.57Q17.813 0.984 17.016 0.984Z",
  "check": "M21 6.984L9 18.984L3.516 13.5L4.922 12.094L9 16.172L19.594 5.578L21 6.984Z",
  "check-all": "M0.422 13.406L6 18.984L7.406 17.578L1.828 12L0.422 13.406ZM22.219 5.578L11.672 16.172L7.5 12L6.047 13.406L11.672 18.984L23.672 6.984L22.219 5.578ZM18 6.984L16.594 5.578L10.219 11.953L11.672 13.359L18 6.984Z",
  "check-circle": "M12 2.016Q9.281 2.016 6.984 3.352Q4.688 4.688 3.352 6.984Q2.016 9.281 2.016 12Q2.016 14.719 3.352 17.016Q4.688 19.313 6.984 20.648Q9.281 21.984 12 21.984Q14.719 21.984 17.016 20.648Q19.313 19.313 20.648 17.016Q21.984 14.719 21.984 12Q21.984 9.281 20.648 6.984Q19.313 4.688 17.016 3.352Q14.719 2.016 12 2.016ZM9.984 17.016L5.016 12L6.422 10.594L9.984 14.156L17.578 6.563L18.984 8.016L9.984 17.016Z",
  "check-circle-outline": "M12 2.016Q9.281 2.016 6.984 3.352Q4.688 4.688 3.352 6.984Q2.016 9.281 2.016 12Q2.016 14.719 3.352 17.016Q4.688 19.313 6.984 20.648Q9.281 21.984 12 21.984Q14.719 21.984 17.016 20.648Q19.313 19.313 20.648 17.016Q21.984 14.719 21.984 12Q21.984 9.281 20.648 6.984Q19.313 4.688 17.016 3.352Q14.719 2.016 12 2.016ZM12 20.016Q9.844 20.016 7.992 18.938Q6.141 17.859 5.063 16.008Q3.984 14.156 3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Q14.156 3.984 16.008 5.063Q17.859 6.141 18.938 7.992Q20.016 9.844 20.016 12Q20.016 14.156 18.938 16.008Q17.859 17.859 16.008 18.938Q14.156 20.016 12 20.016ZM16.594 7.594L9.984 14.156L7.406 11.578L6 12.984L9.984 17.016L18 9L16.594 7.594Z",
  "check-decagram": "M23.016 12L20.578 9.234L20.906 5.531L17.297 4.734L15.422 1.547L12 3L8.578 1.547L6.703 4.734L3.094 5.531L3.422 9.188L0.984 12L3.422 14.766L3.094 18.469L6.703 19.313L8.578 22.453L12 21L15.422 22.453L17.297 19.266L20.906 18.469L20.578 14.766L23.016 12ZM9.984 17.016L6 12.984L7.406 11.578L9.984 14.156L16.594 7.594L18 9L9.984 17.016Z",
  "check-decagram-outline": "M23.016 12L20.578 9.188L20.906 5.484L17.297 4.688L15.422 1.5L12 3L8.578 1.5L6.703 4.688L3.094 5.484L3.422 9.188L0.984 12L3.422 14.813L3.094 18.516L6.703 19.313L8.578 22.5L12 21L15.422 22.5L17.297 19.313L20.906 18.516L20.578 14.813L23.016 12ZM18.703 16.922L15.984 17.484L14.578 19.922L12 18.797L9.422 19.922L8.016 17.484L5.297 16.922L5.484 14.109L3.703 12L5.484 9.891L5.297 7.078L8.016 6.516L9.422 4.078L12 5.203L14.578 4.078L15.984 6.516L18.703 7.078L18.516 9.891L20.297 12L18.516 14.109L18.703 16.922ZM16.594 7.594L18 9L9.984 17.016L6 12.984L7.406 11.578L9.984 14.203L16.594 7.594Z",
  "chevron-double-left": "M18.422 7.406L17.016 6L11.016 12L17.016 18L18.422 16.594L13.828 12L18.422 7.406ZM12.422 7.406L11.016 6L5.016 12L11.016 18L12.422 16.594L7.828 12L12.422 7.406Z",
  "chevron-double-right": "M5.578 7.406L6.984 6L12.984 12L6.984 18L5.578 16.594L10.172 12L5.578 7.406ZM11.578 7.406L12.984 6L18.984 12L12.984 18L11.578 16.594L16.172 12L11.578 7.406Z",
  "chevron-down": "M7.406 8.578L12 13.172L16.594 8.578L18 9.984L12 15.984L6 9.984L7.406 8.578Z",
  "chevron-left": "M15.422 16.594L10.828 12L15.422 7.406L14.016 6L8.016 12L14.016 18L15.422 16.594Z",
  "chevron-right": "M8.578 16.594L13.172 12L8.578 7.406L9.984 6L15.984 12L9.984 18L8.578 16.594Z",
  "chevron-up": "M7.406 15.422L12 10.828L16.594 15.422L18 14.016L12 8.016L6 14.016L7.406 15.422Z",
  "clock-outline": "M12 20.016Q14.156 20.016 16.008 18.938Q17.859 17.859 18.938 16.008Q20.016 14.156 20.016 12Q20.016 9.844 18.938 7.992Q17.859 6.141 16.008 5.063Q14.156 3.984 12 3.984Q9.844 3.984 7.992 5.063Q6.141 6.141 5.063 7.992Q3.984 9.844 3.984 12Q3.984 14.156 5.063 16.008Q6.141 17.859 7.992 18.938Q9.844 20.016 12 20.016ZM12 2.016Q13.969 2.016 15.82 2.766Q17.672 3.516 19.078 4.922Q20.484 6.328 21.234 8.18Q21.984 10.031 21.984 12Q21.984 13.969 21.234 15.82Q20.484 17.672 19.078 19.078Q17.672 20.484 15.82 21.234Q13.969 21.984 12 21.984Q9.281 21.984 6.984 20.648Q4.688 19.313 3.352 17.016Q2.016 14.719 2.016 12Q2.016 10.031 2.766 8.18Q3.516 6.328 4.922 4.922Q6.328 3.516 8.18 2.766Q10.031 2.016 12 2.016ZM12.516 6.984L12.516 12.234L17.016 14.906L16.266 16.172L11.016 12.984L11.016 6.984L12.516 6.984Z",
  "close": "M18.984 6.422L17.578 5.016L12 10.594L6.422 5.016L5.016 6.422L10.594 12L5.016 17.578L6.422 18.984L12 13.406L17.578 18.984L18.984 17.578L13.406 12L18.984 6.422Z",
  "close-circle-outline": "M12 20.016Q9.844 20.016 7.992 18.938Q6.141 17.859 5.063 16.008Q3.984 14.156 3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Q14.156 3.984 16.008 5.063Q17.859 6.141 18.938 7.992Q20.016 9.844 20.016 12Q20.016 14.156 18.938 16.008Q17.859 17.859 16.008 18.938Q14.156 20.016 12 20.016ZM12 2.016Q9.281 2.016 6.984 3.352Q4.688 4.688 3.352 6.984Q2.016 9.281 2.016 12Q2.016 14.719 3.352 17.016Q4.688 19.313 6.984 20.648Q9.281 21.984 12 21.984Q14.719 21.984 17.016 20.648Q19.313 19.313 20.648 17.016Q21.984 14.719 21.984 12Q21.984 9.281 20.648 6.984Q19.313 4.688 17.016 3.352Q14.719 2.016 12 2.016ZM14.578 8.016L12 10.594L9.422 8.016L8.016 9.422L10.594 12L8.016 14.578L9.422 15.984L12 13.406L14.578 15.984L15.984 14.578L13.406 12L15.984 9.422L14.578 8.016Z",
  "cloud-upload-outline": "M6.516 20.016Q4.219 20.016 2.602 18.422Q0.984 16.828 0.984 14.578Q0.984 12.609 2.156 11.086Q3.328 9.563 5.25 9.141Q5.859 6.844 7.734 5.414Q9.609 3.984 12 3.984Q14.953 3.984 16.969 6.023Q18.984 8.063 18.984 11.016Q20.719 11.203 21.867 12.492Q23.016 13.781 23.016 15.516Q23.016 17.391 21.703 18.703Q20.391 20.016 18.516 20.016L12.984 20.016Q12.188 20.016 11.602 19.43Q11.016 18.844 11.016 18L11.016 12.844L9.422 14.391L8.016 12.984L12 9L15.984 12.984L14.578 14.391L12.984 12.844L12.984 18L18.516 18Q19.547 18 20.273 17.273Q21 16.547 21 15.492Q21 14.438 20.273 13.711Q19.547 12.984 18.516 12.984L17.016 12.984L17.016 11.016Q17.016 8.953 15.539 7.477Q14.063 6 12 6Q9.938 6 8.461 7.477Q6.984 8.953 6.984 11.016L6.516 11.016Q5.063 11.016 4.031 12.023Q3 13.031 3 14.484Q3 15.938 4.031 16.969Q5.063 18 6.516 18L9 18L9 20.016L6.516 20.016ZM12 12.984L12 12.984Z",
  "code-tags": "M14.578 16.594L19.219 12L14.578 7.406L15.984 6L21.984 12L15.984 18L14.578 16.594ZM9.422 16.594L4.781 12L9.422 7.406L8.016 6L2.016 12L8.016 18L9.422 16.594Z",
  "coffee": "M2.016 21L20.016 21L20.016 18.984L2.016 18.984L2.016 21ZM20.016 8.016L18 8.016L18 5.016L20.016 5.016L20.016 8.016ZM20.016 3L3.984 3L3.984 12.984Q3.984 14.672 5.156 15.844Q6.328 17.016 8.016 17.016L14.016 17.016Q15.656 17.016 16.828 15.844Q18 14.672 18 12.984L18 9.984L20.016 9.984Q20.813 9.984 21.398 9.398Q21.984 8.813 21.984 8.016L21.984 5.016Q21.984 4.172 21.398 3.586Q20.813 3 20.016 3Z",
  "coffee-outline": "M2.016 21L2.016 18.984L20.016 18.984L20.016 21L2.016 21ZM20.016 8.016L20.016 5.016L18 5.016L18 8.016L20.016 8.016ZM20.016 3Q20.813 3 21.398 3.586Q21.984 4.172 21.984 5.016L21.984 8.016Q21.984 8.813 21.398 9.398Q20.813 9.984 20.016 9.984L18 9.984L18 12.984Q18 14.672 16.828 15.844Q15.656 17.016 14.016 17.016L8.016 17.016Q6.328 17.016 5.156 15.844Q3.984 14.672 3.984 12.984L3.984 3L20.016 3ZM15.984 5.016L6 5.016L6 12.984Q6 13.828 6.586 14.414Q7.172 15 8.016 15L14.016 15Q14.813 15 15.398 14.414Q15.984 13.828 15.984 12.984L15.984 5.016Z",
  "cog-outline": "M12 8.016Q13.641 8.016 14.813 9.188Q15.984 10.359 15.984 12Q15.984 13.641 14.813 14.813Q13.641 15.984 12 15.984Q10.359 15.984 9.188 14.813Q8.016 13.641 8.016 12Q8.016 10.359 9.188 9.188Q10.359 8.016 12 8.016ZM12 9.984Q11.156 9.984 10.57 10.57Q9.984 11.156 9.984 12Q9.984 12.844 10.57 13.43Q11.156 14.016 12 14.016Q12.844 14.016 13.43 13.43Q14.016 12.844 14.016 12Q14.016 11.156 13.43 10.57Q12.844 9.984 12 9.984ZM9.984 21.984Q9.797 21.984 9.656 21.867Q9.516 21.75 9.516 21.563L9.141 18.938Q8.297 18.609 7.453 17.953L4.969 18.938Q4.781 19.031 4.594 18.961Q4.406 18.891 4.359 18.75L2.344 15.281Q2.25 15.094 2.273 14.93Q2.297 14.766 2.438 14.625L4.547 12.984L4.5 12L4.547 11.016L2.438 9.375Q2.297 9.234 2.273 9.07Q2.25 8.906 2.344 8.719L4.359 5.25Q4.406 5.109 4.594 5.039Q4.781 4.969 4.969 5.063L7.453 6.047Q8.297 5.391 9.141 5.063L9.516 2.438Q9.516 2.25 9.656 2.133Q9.797 2.016 9.984 2.016L14.016 2.016Q14.203 2.016 14.344 2.133Q14.484 2.25 14.484 2.438L14.859 5.063Q15.703 5.391 16.547 6.047L19.031 5.063Q19.219 4.969 19.406 5.039Q19.594 5.109 19.641 5.25L21.656 8.719Q21.75 8.906 21.727 9.07Q21.703 9.234 21.563 9.375L19.453 11.016L19.5 12L19.453 12.984L21.563 14.625Q21.703 14.766 21.727 14.93Q21.75 15.094 21.656 15.281L19.641 18.75Q19.594 18.891 19.406 18.961Q19.219 19.031 19.031 18.938L16.547 17.953Q15.703 18.609 14.859 18.938L14.484 21.563Q14.484 21.75 14.344 21.867Q14.203 21.984 14.016 21.984L9.984 21.984ZM11.25 3.984L10.875 6.609Q9.047 6.984 7.828 8.391L5.438 7.359L4.688 8.672L6.797 10.219Q6.188 12 6.797 13.781L4.688 15.375L5.438 16.641L7.875 15.609Q9.094 17.016 10.875 17.391L11.25 20.016L12.75 20.016L13.125 17.391Q14.906 17.016 16.125 15.609L18.563 16.641L19.313 15.375L17.203 13.828Q17.813 12 17.203 10.219L19.313 8.672L18.563 7.359L16.172 8.391Q14.953 6.984 13.125 6.609L12.75 3.984L11.25 3.984Z",
  "comment": "M9 21.984Q8.578 21.984 8.297 21.703Q8.016 21.422 8.016 21L8.016 18L3.984 18Q3.188 18 2.602 17.414Q2.016 16.828 2.016 15.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L13.922 18L10.219 21.703Q9.891 21.984 9.516 21.984L9 21.984Z",
  "comment-alert-outline": "M9 21.984Q8.578 21.984 8.297 21.703Q8.016 21.422 8.016 21L8.016 18L3.984 18Q3.188 18 2.602 17.414Q2.016 16.828 2.016 15.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L13.922 18L10.219 21.703Q9.891 21.984 9.516 21.984L9 21.984ZM9.984 15.984L9.984 19.078L13.078 15.984L20.016 15.984L20.016 3.984L3.984 3.984L3.984 15.984L9.984 15.984ZM12.984 9.984L11.016 9.984L11.016 6L12.984 6L12.984 9.984ZM12.984 14.016L11.016 14.016L11.016 12L12.984 12L12.984 14.016Z",
  "comment-check-outline": "M9 21.984Q8.578 21.984 8.297 21.703Q8.016 21.422 8.016 21L8.016 18L3.984 18Q3.188 18 2.602 17.414Q2.016 16.828 2.016 15.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L13.922 18L10.219 21.703Q9.891 21.984 9.516 21.984L9 21.984ZM9.984 15.984L9.984 19.078L13.078 15.984L20.016 15.984L20.016 3.984L3.984 3.984L3.984 15.984L9.984 15.984ZM15.609 6L17.016 7.406L10.453 14.016L6.984 10.5L8.391 9.094L10.453 11.156L15.609 6Z",
  "comment-multiple-outline": "M12 23.016Q11.578 23.016 11.297 22.711Q11.016 22.406 11.016 21.984L11.016 18.984L6.984 18.984Q6.188 18.984 5.602 18.398Q5.016 17.813 5.016 17.016L5.016 6.984Q5.016 6.188 5.602 5.602Q6.188 5.016 6.984 5.016L21 5.016Q21.844 5.016 22.43 5.602Q23.016 6.188 23.016 6.984L23.016 17.016Q23.016 17.813 22.43 18.398Q21.844 18.984 21 18.984L16.922 18.984L13.219 22.688Q12.891 23.016 12.516 23.016L12 23.016ZM12.984 17.016L12.984 20.063L16.078 17.016L21 17.016L21 6.984L6.984 6.984L6.984 17.016L12.984 17.016ZM3 15L0.984 15L0.984 3Q0.984 2.156 1.57 1.57Q2.156 0.984 3 0.984L18.984 0.984L18.984 3L3 3L3 15Z",
  "comment-text-outline": "M9 21.984Q8.578 21.984 8.297 21.703Q8.016 21.422 8.016 21L8.016 18L3.984 18Q3.188 18 2.602 17.414Q2.016 16.828 2.016 15.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L13.922 18L10.219 21.703Q9.891 21.984 9.516 21.984L9 21.984ZM9.984 15.984L9.984 19.078L13.078 15.984L20.016 15.984L20.016 3.984L3.984 3.984L3.984 15.984L9.984 15.984ZM6 6.984L18 6.984L18 9L6 9L6 6.984ZM6 11.016L15 11.016L15 12.984L6 12.984L6 11.016Z",
  "compass": "M14.203 14.203L6 18L9.797 9.797L18 6L14.203 14.203ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016ZM12 10.922Q11.531 10.922 11.227 11.227Q10.922 11.531 10.922 12Q10.922 12.469 11.227 12.773Q11.531 13.078 12 13.078Q12.469 13.078 12.773 12.773Q13.078 12.469 13.078 12Q13.078 11.531 12.773 11.227Q12.469 10.922 12 10.922Z",
  "compass-outline": "M6.984 17.016L10.219 10.219L17.016 6.984L13.781 13.781L6.984 17.016ZM12 11.109Q11.625 11.109 11.367 11.367Q11.109 11.625 11.109 12Q11.109 12.375 11.367 12.633Q11.625 12.891 12 12.891Q12.375 12.891 12.633 12.633Q12.891 12.375 12.891 12Q12.891 11.625 12.633 11.367Q12.375 11.109 12 11.109ZM12 2.016Q13.969 2.016 15.82 2.766Q17.672 3.516 19.078 4.922Q20.484 6.328 21.234 8.18Q21.984 10.031 21.984 12Q21.984 13.969 21.234 15.82Q20.484 17.672 19.078 19.078Q17.672 20.484 15.82 21.234Q13.969 21.984 12 21.984Q10.031 21.984 8.18 21.234Q6.328 20.484 4.922 19.078Q3.516 17.672 2.766 15.82Q2.016 13.969 2.016 12Q2.016 10.031 2.766 8.18Q3.516 6.328 4.922 4.922Q6.328 3.516 8.18 2.766Q10.031 2.016 12 2.016ZM12 3.984Q9.844 3.984 7.992 5.063Q6.141 6.141 5.063 7.992Q3.984 9.844 3.984 12Q3.984 14.156 5.063 16.008Q6.141 17.859 7.992 18.938Q9.844 20.016 12 20.016Q14.156 20.016 16.008 18.938Q17.859 17.859 18.938 16.008Q20.016 14.156 20.016 12Q20.016 9.844 18.938 7.992Q17.859 6.141 16.008 5.063Q14.156 3.984 12 3.984Z",
  "console": "M20.016 18.984L20.016 6.984L3.984 6.984L3.984 18.984L20.016 18.984ZM20.016 3Q20.813 3 21.398 3.586Q21.984 4.172 21.984 5.016L21.984 18.984Q21.984 19.828 21.398 20.414Q20.813 21 20.016 21L3.984 21Q3.188 21 2.602 20.414Q2.016 19.828 2.016 18.984L2.016 5.016Q2.016 4.172 2.602 3.586Q3.188 3 3.984 3L20.016 3ZM12.984 17.016L12.984 15L18 15L18 17.016L12.984 17.016ZM9.563 12.984L5.578 9L8.391 9L11.719 12.281Q12 12.609 12 13.008Q12 13.406 11.719 13.734L8.438 17.016L5.578 17.016L9.563 12.984Z",
  "content-copy": "M18.984 21L8.016 21L8.016 6.984L18.984 6.984L18.984 21ZM18.984 5.016L8.016 5.016Q7.172 5.016 6.586 5.602Q6 6.188 6 6.984L6 21Q6 21.844 6.586 22.43Q7.172 23.016 8.016 23.016L18.984 23.016Q19.828 23.016 20.414 22.43Q21 21.844 21 21L21 6.984Q21 6.188 20.414 5.602Q19.828 5.016 18.984 5.016ZM15.984 0.984L3.984 0.984Q3.188 0.984 2.602 1.57Q2.016 2.156 2.016 3L2.016 17.016L3.984 17.016L3.984 3L15.984 3L15.984 0.984Z",
  "content-save-outline": "M17.016 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 6.984L17.016 3ZM18.984 18.984L5.016 18.984L5.016 5.016L16.172 5.016L18.984 7.828L18.984 18.984ZM12 12Q10.734 12 9.867 12.867Q9 13.734 9 15Q9 16.266 9.867 17.133Q10.734 18 12 18Q13.266 18 14.133 17.133Q15 16.266 15 15Q15 13.734 14.133 12.867Q13.266 12 12 12ZM6 6L15 6L15 9.984L6 9.984L6 6Z",
  "cube-outline": "M21 16.5Q21 17.109 20.484 17.391L12.563 21.797Q12.328 21.984 12 21.984Q11.672 21.984 11.438 21.797L3.516 17.391Q3 17.109 3 16.5L3 7.5Q3 6.891 3.516 6.609L11.438 2.203Q11.672 2.016 12 2.016Q12.328 2.016 12.563 2.203L20.484 6.609Q21 6.891 21 7.5L21 16.5ZM12 4.172L6.047 7.5L12 10.828L17.953 7.5L12 4.172ZM5.016 15.891L11.016 19.313L11.016 12.563L5.016 9.188L5.016 15.891ZM18.984 15.891L18.984 9.188L12.984 12.563L12.984 19.313L18.984 15.891Z",
  "delete": "M18.984 3.984L15.516 3.984L14.484 3L9.516 3L8.484 3.984L5.016 3.984L5.016 6L18.984 6L18.984 3.984ZM6 18.984Q6 19.828 6.586 20.414Q7.172 21 8.016 21L15.984 21Q16.828 21 17.414 20.414Q18 19.828 18 18.984L18 6.984L6 6.984L6 18.984Z",
  "delete-forever-outline": "M14.109 10.453L12 12.609L9.891 10.453L8.438 11.859L10.594 14.016L8.484 16.125L9.891 17.531L12 15.422L14.109 17.531L15.516 16.125L13.406 14.016L15.516 11.859L14.109 10.453ZM15.516 3.984L14.484 3L9.516 3L8.484 3.984L5.016 3.984L5.016 6L18.984 6L18.984 3.984L15.516 3.984ZM6 18.984Q6 19.828 6.586 20.414Q7.172 21 8.016 21L15.984 21Q16.828 21 17.414 20.414Q18 19.828 18 18.984L18 6.984L6 6.984L6 18.984ZM8.016 9L15.984 9L15.984 18.984L8.016 18.984L8.016 9Z",
  "dots-horizontal": "M15.984 12Q15.984 11.156 16.57 10.57Q17.156 9.984 18 9.984Q18.844 9.984 19.43 10.57Q20.016 11.156 20.016 12Q20.016 12.844 19.43 13.43Q18.844 14.016 18 14.016Q17.156 14.016 16.57 13.43Q15.984 12.844 15.984 12ZM9.984 12Q9.984 11.156 10.57 10.57Q11.156 9.984 12 9.984Q12.844 9.984 13.43 10.57Q14.016 11.156 14.016 12Q14.016 12.844 13.43 13.43Q12.844 14.016 12 14.016Q11.156 14.016 10.57 13.43Q9.984 12.844 9.984 12ZM3.984 12Q3.984 11.156 4.57 10.57Q5.156 9.984 6 9.984Q6.844 9.984 7.43 10.57Q8.016 11.156 8.016 12Q8.016 12.844 7.43 13.43Q6.844 14.016 6 14.016Q5.156 14.016 4.57 13.43Q3.984 12.844 3.984 12Z",
  "dots-vertical": "M12 15.984Q12.844 15.984 13.43 16.57Q14.016 17.156 14.016 18Q14.016 18.844 13.43 19.43Q12.844 20.016 12 20.016Q11.156 20.016 10.57 19.43Q9.984 18.844 9.984 18Q9.984 17.156 10.57 16.57Q11.156 15.984 12 15.984ZM12 9.984Q12.844 9.984 13.43 10.57Q14.016 11.156 14.016 12Q14.016 12.844 13.43 13.43Q12.844 14.016 12 14.016Q11.156 14.016 10.57 13.43Q9.984 12.844 9.984 12Q9.984 11.156 10.57 10.57Q11.156 9.984 12 9.984ZM12 3.984Q12.844 3.984 13.43 4.57Q14.016 5.156 14.016 6Q14.016 6.844 13.43 7.43Q12.844 8.016 12 8.016Q11.156 8.016 10.57 7.43Q9.984 6.844 9.984 6Q9.984 5.156 10.57 4.57Q11.156 3.984 12 3.984Z",
  "download": "M5.016 20.016L18.984 20.016L18.984 18L5.016 18L5.016 20.016ZM18.984 9L15 9L15 3L9 3L9 9L5.016 9L12 15.984L18.984 9Z",
  "drag-vertical": "M9 3L11.016 3L11.016 5.016L9 5.016L9 3ZM12.984 3L15 3L15 5.016L12.984 5.016L12.984 3ZM9 6.984L11.016 6.984L11.016 9L9 9L9 6.984ZM12.984 6.984L15 6.984L15 9L12.984 9L12.984 6.984ZM9 11.016L11.016 11.016L11.016 12.984L9 12.984L9 11.016ZM12.984 11.016L15 11.016L15 12.984L12.984 12.984L12.984 11.016ZM9 15L11.016 15L11.016 17.016L9 17.016L9 15ZM12.984 15L15 15L15 17.016L12.984 17.016L12.984 15ZM9 18.984L11.016 18.984L11.016 21L9 21L9 18.984ZM12.984 18.984L15 18.984L15 21L12.984 21L12.984 18.984Z",
  "email": "M20.016 8.016L12 12.984L3.984 8.016L3.984 6L12 11.016L20.016 6L20.016 8.016ZM20.016 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 6Q21.984 5.156 21.398 4.57Q20.813 3.984 20.016 3.984Z",
  "email-alert-outline": "M24 6.984L21.984 6.984L21.984 12.984L24 12.984L24 6.984ZM24 15L21.984 15L21.984 17.016L24 17.016L24 15ZM20.016 6Q20.016 5.156 19.43 4.57Q18.844 3.984 18 3.984L2.016 3.984Q1.172 3.984 0.586 4.57Q0 5.156 0 6L0 18Q0 18.844 0.586 19.43Q1.172 20.016 2.016 20.016L18 20.016Q18.844 20.016 19.43 19.43Q20.016 18.844 20.016 18L20.016 6ZM18 6L9.984 11.016L2.016 6L18 6ZM18 18L2.016 18L2.016 8.016L9.984 12.984L18 8.016L18 18Z",
  "email-fast-outline": "M21.984 5.484L9 5.484Q8.156 5.484 7.57 6.07Q6.984 6.656 6.984 7.5L6.984 16.5Q6.984 17.344 7.57 17.93Q8.156 18.516 9 18.516L21.984 18.516Q22.828 18.516 23.414 17.93Q24 17.344 24 16.5L24 7.5Q24 6.656 23.414 6.07Q22.828 5.484 21.984 5.484ZM21.984 16.5L9 16.5L9 9.188L15.516 12.516L21.984 9.188L21.984 16.5ZM15.516 10.828L9 7.5L21.984 7.5L15.516 10.828ZM5.016 16.5Q5.016 16.641 5.016 16.875L5.063 17.016L0.984 17.016Q0.609 17.016 0.305 16.711Q0 16.406 0 16.008Q0 15.609 0.305 15.305Q0.609 15 0.984 15L5.016 15L5.016 16.5ZM3 6.984L5.063 6.984L5.016 7.5L5.016 9L3 9Q2.578 9 2.297 8.695Q2.016 8.391 2.016 7.992Q2.016 7.594 2.297 7.289Q2.578 6.984 3 6.984ZM0.984 12Q0.984 11.578 1.289 11.297Q1.594 11.016 2.016 11.016L5.016 11.016L5.016 12.984L2.016 12.984Q1.594 12.984 1.289 12.703Q0.984 12.422 0.984 12Z",
  "email-outline": "M21.984 6Q21.984 5.156 21.398 4.57Q20.813 3.984 20.016 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 6ZM20.016 6L12 11.016L3.984 6L20.016 6ZM20.016 18L3.984 18L3.984 8.016L12 12.984L20.016 8.016L20.016 18Z",
  "email-search-outline": "M16.5 11.016Q18.375 11.016 19.688 12.328Q21 13.641 21 15.516Q21 16.828 20.297 17.906L23.391 21L21.984 22.406L18.891 19.313Q17.766 20.016 16.5 20.016Q14.625 20.016 13.313 18.703Q12 17.391 12 15.516Q12 13.641 13.313 12.328Q14.625 11.016 16.5 11.016ZM16.5 12.984Q15.469 12.984 14.742 13.734Q14.016 14.484 14.016 15.516Q14.016 16.547 14.742 17.273Q15.469 18 16.5 18Q17.531 18 18.258 17.273Q18.984 16.547 18.984 15.516Q18.984 14.484 18.258 13.734Q17.531 12.984 16.5 12.984ZM10.5 18L3 18L3 8.016L10.641 12.75Q11.391 11.063 12.984 10.031Q14.578 9 16.5 9Q17.063 9 17.297 9.047L18.984 8.016L18.984 9.516Q20.063 9.938 21 10.828L21 6Q21 5.156 20.414 4.57Q19.828 3.984 18.984 3.984L3 3.984Q2.156 3.984 1.57 4.57Q0.984 5.156 0.984 6L0.984 18Q0.984 18.844 1.57 19.43Q2.156 20.016 3 20.016L11.813 20.016Q10.969 19.125 10.5 18ZM18.984 6L11.016 11.016L3 6L18.984 6Z",
  "emoticon-happy-outline": "M20.016 12Q20.016 9.844 18.938 7.992Q17.859 6.141 16.008 5.063Q14.156 3.984 12 3.984Q9.844 3.984 7.992 5.063Q6.141 6.141 5.063 7.992Q3.984 9.844 3.984 12Q3.984 14.156 5.063 16.008Q6.141 17.859 7.992 18.938Q9.844 20.016 12 20.016Q14.156 20.016 16.008 18.938Q17.859 17.859 18.938 16.008Q20.016 14.156 20.016 12ZM21.984 12Q21.984 13.969 21.234 15.82Q20.484 17.672 19.078 19.078Q17.672 20.484 15.82 21.234Q13.969 21.984 12 21.984Q10.031 21.984 8.18 21.234Q6.328 20.484 4.922 19.078Q3.516 17.672 2.766 15.82Q2.016 13.969 2.016 12Q2.016 10.031 2.766 8.18Q3.516 6.328 4.922 4.922Q6.328 3.516 8.18 2.766Q10.031 2.016 12 2.016Q13.969 2.016 15.82 2.766Q17.672 3.516 19.078 4.922Q20.484 6.328 21.234 8.18Q21.984 10.031 21.984 12ZM9.984 9.516Q9.984 10.078 9.539 10.547Q9.094 11.016 8.508 11.016Q7.922 11.016 7.453 10.547Q6.984 10.078 6.984 9.492Q6.984 8.906 7.453 8.461Q7.922 8.016 8.508 8.016Q9.094 8.016 9.539 8.461Q9.984 8.906 9.984 9.516ZM17.016 9.516Q17.016 10.078 16.547 10.547Q16.078 11.016 15.492 11.016Q14.906 11.016 14.461 10.547Q14.016 10.078 14.016 9.492Q14.016 8.906 14.461 8.461Q14.906 8.016 15.492 8.016Q16.078 8.016 16.547 8.461Q17.016 8.906 17.016 9.516ZM12 17.25Q10.734 17.25 9.609 16.758Q8.484 16.266 7.828 15.422L9.234 14.016Q9.563 14.531 10.313 14.883Q11.063 15.234 12 15.234Q12.938 15.234 13.688 14.883Q14.438 14.531 14.766 14.016L16.172 15.422Q15.516 16.266 14.391 16.758Q13.266 17.25 12 17.25Z",
  "eye": "M12 9Q10.734 9 9.867 9.867Q9 10.734 9 12Q9 13.266 9.867 14.133Q10.734 15 12 15Q13.266 15 14.133 14.133Q15 13.266 15 12Q15 10.734 14.133 9.867Q13.266 9 12 9ZM12 17.016Q10.641 17.016 9.492 16.336Q8.344 15.656 7.664 14.508Q6.984 13.359 6.984 12Q6.984 10.641 7.664 9.492Q8.344 8.344 9.492 7.664Q10.641 6.984 12 6.984Q13.359 6.984 14.508 7.664Q15.656 8.344 16.336 9.492Q17.016 10.641 17.016 12Q17.016 13.359 16.336 14.508Q15.656 15.656 14.508 16.336Q13.359 17.016 12 17.016ZM12 4.5Q8.297 4.5 5.297 6.586Q2.297 8.672 0.984 12Q2.297 15.328 5.297 17.414Q8.297 19.5 12 19.5Q15.703 19.5 18.703 17.414Q21.703 15.328 23.016 12Q21.703 8.672 18.703 6.586Q15.703 4.5 12 4.5Z",
  "eye-outline": "M12 9Q13.266 9 14.133 9.867Q15 10.734 15 12Q15 13.266 14.133 14.133Q13.266 15 12 15Q10.734 15 9.867 14.133Q9 13.266 9 12Q9 10.734 9.867 9.867Q10.734 9 12 9ZM12 4.5Q15.703 4.5 18.703 6.586Q21.703 8.672 23.016 12Q21.703 15.328 18.703 17.414Q15.703 19.5 12 19.5Q8.297 19.5 5.297 17.414Q2.297 15.328 0.984 12Q2.297 8.672 5.297 6.586Q8.297 4.5 12 4.5ZM3.188 12Q4.406 14.531 6.797 16.008Q9.188 17.484 12 17.484Q14.813 17.484 17.203 16.008Q19.594 14.531 20.813 12Q19.594 9.469 17.203 7.992Q14.813 6.516 12 6.516Q9.188 6.516 6.797 7.992Q4.406 9.469 3.188 12Z",
  "feather": "M21.984 2.016Q21.563 2.016 21.141 2.016Q20.063 2.109 18.938 2.391Q17.297 2.813 15.75 3.563Q13.781 4.453 12.094 5.906Q10.031 7.547 8.344 9.891Q6.75 12.047 5.391 14.438Q4.313 16.359 3.422 18.328Q2.813 19.734 2.344 21L2.016 21.984L3.938 21Q5.016 19.125 5.742 18.117Q6.469 17.109 7.547 15.984Q9.656 16.641 11.344 16.266Q13.406 15.844 15 14.016Q13.641 13.594 12.141 13.594Q11.156 13.594 9.047 13.828Q11.016 12.469 12.563 12.07Q14.109 11.672 15.984 12L17.016 9.984Q15.609 9.75 14.555 9.75Q13.5 9.75 12.234 10.031Q13.875 8.859 14.953 8.438Q16.313 7.922 18 8.016L19.219 6.047Q18.094 6 17.156 6.094Q16.359 6.234 14.906 6.563Q16.125 5.484 17.344 4.945Q18.563 4.406 20.156 4.313L20.766 3.328Q21.516 2.25 21.984 2.016Z",
  "file": "M12.984 9L12.984 3.516L18.516 9L12.984 9ZM6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 8.016L14.016 2.016L6 2.016Z",
  "file-check-outline": "M23.484 17.016L18.516 21.984L15 18.516L16.5 17.016L18.516 18.984L21.984 15.516L23.484 17.016ZM13.078 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 13.078Q18.609 12.984 19.008 12.984Q19.406 12.984 20.016 13.078L20.016 8.016L14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L13.828 21.984Q13.266 21.047 13.078 20.016Z",
  "file-code": "M12.984 9L18.516 9L12.984 3.516L12.984 9ZM6 2.016L14.016 2.016L20.016 8.016L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 3.984Q3.984 3.188 4.57 2.602Q5.156 2.016 6 2.016ZM6.141 15.516L9.844 19.219L11.297 17.813L8.953 15.516L11.297 13.172L9.844 11.766L6.141 15.516ZM17.297 15.516L13.547 11.766L12.141 13.172L14.438 15.516L12.141 17.813L13.547 19.219L17.297 15.516Z",
  "file-code-outline": "M14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 8.016L14.016 2.016ZM18 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 20.016ZM9.563 15.656L11.625 17.719L10.359 18.984L6.984 15.656L10.359 12.281L11.625 13.547L9.563 15.656ZM17.016 15.656L13.641 18.984L12.375 17.719L14.484 15.656L12.375 13.547L13.641 12.281L17.016 15.656Z",
  "file-document-edit-outline": "M8.016 12L15.984 12L15.984 14.016L8.016 14.016L8.016 12ZM9.984 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 12.094L20.016 10.078L20.016 8.016L14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L9.984 21.984L9.984 20.016ZM8.016 18L12.094 18L12.984 17.109L12.984 15.984L8.016 15.984L8.016 18ZM20.203 12.984Q20.391 12.984 20.578 13.219L21.891 14.484Q22.031 14.672 22.031 14.906Q22.031 15.141 21.891 15.281L20.906 16.313L18.797 14.203L19.781 13.219Q20.016 12.984 20.203 12.984ZM20.203 16.922L14.109 23.016L12 23.016L12 20.906L18.094 14.813L20.203 16.922Z",
  "file-document-multiple-outline": "M15.984 0L8.016 0Q7.172 0 6.586 0.586Q6 1.172 6 2.016L6 18Q6 18.844 6.586 19.43Q7.172 20.016 8.016 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 6L15.984 0ZM20.016 18L8.016 18L8.016 2.016L15 2.016L15 6.984L20.016 6.984L20.016 18ZM3.984 3.984L3.984 21.984L20.016 21.984L20.016 24L3.984 24Q3.188 24 2.602 23.414Q2.016 22.828 2.016 21.984L2.016 3.984L3.984 3.984ZM9.984 9.984L9.984 12L18 12L18 9.984L9.984 9.984ZM9.984 14.016L9.984 15.984L15 15.984L15 14.016L9.984 14.016Z",
  "file-document-outline": "M6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 8.016L14.016 2.016L6 2.016ZM6 3.984L12.984 3.984L12.984 9L18 9L18 20.016L6 20.016L6 3.984ZM8.016 12L8.016 14.016L15.984 14.016L15.984 12L8.016 12ZM8.016 15.984L8.016 18L12.984 18L12.984 15.984L8.016 15.984Z",
  "file-document-plus-outline": "M23.016 18L20.016 18L20.016 15L18 15L18 18L15 18L15 20.016L18 20.016L18 23.016L20.016 23.016L20.016 20.016L23.016 20.016L23.016 18ZM6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L13.828 21.984Q13.266 21.047 13.078 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 13.078Q18.516 12.984 18.984 12.984Q19.453 12.984 20.016 13.078L20.016 8.016L14.016 2.016L6 2.016ZM8.016 12L8.016 14.016L15.984 14.016L15.984 12L8.016 12ZM8.016 15.984L8.016 18L12.984 18L12.984 15.984L8.016 15.984Z",
  "file-eye-outline": "M17.016 18Q17.438 18 17.719 18.281Q18 18.563 18 18.984Q18 19.406 17.719 19.711Q17.438 20.016 17.016 20.016Q16.594 20.016 16.289 19.711Q15.984 19.406 15.984 18.984Q15.984 18.563 16.289 18.281Q16.594 18 17.016 18ZM17.016 15Q15 15 13.359 16.102Q11.719 17.203 11.016 18.984Q11.719 20.766 13.359 21.891Q15 23.016 17.016 23.016Q19.031 23.016 20.648 21.891Q22.266 20.766 23.016 18.984Q22.266 17.203 20.648 16.102Q19.031 15 17.016 15ZM17.016 21.516Q15.984 21.516 15.234 20.766Q14.484 20.016 14.484 18.984Q14.484 17.953 15.234 17.227Q15.984 16.5 17.016 16.5Q18.047 16.5 18.773 17.227Q19.5 17.953 19.5 18.984Q19.5 20.016 18.773 20.766Q18.047 21.516 17.016 21.516ZM9.281 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 13.078Q18.984 13.172 20.016 13.547L20.016 8.016L14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L10.5 21.984Q9.75 21.141 9.281 20.016Z",
  "file-music-outline": "M14.016 2.016L20.016 8.016L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 3.984Q3.984 3.188 4.57 2.602Q5.156 2.016 6 2.016L14.016 2.016ZM18 20.016L18 9L12.984 9L12.984 3.984L6 3.984L6 20.016L18 20.016ZM12.984 9.984L12.984 12L11.016 12L11.016 17.016Q11.016 17.813 10.43 18.398Q9.844 18.984 9 18.984Q8.156 18.984 7.57 18.398Q6.984 17.813 6.984 16.992Q6.984 16.172 7.57 15.586Q8.156 15 9 15Q9.563 15 9.984 15.281L9.984 9.984L12.984 9.984Z",
  "file-outline": "M14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 8.016L14.016 2.016ZM18 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 20.016Z",
  "file-search-outline": "M14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L12.984 21.984Q12.375 21.609 11.883 21.117Q11.391 20.625 11.016 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 10.172Q19.125 10.406 20.016 11.016L20.016 8.016L14.016 2.016ZM20.297 18.891Q20.953 17.859 21 16.664Q21.047 15.469 20.484 14.391Q19.922 13.313 18.891 12.68Q17.859 12.047 16.664 12Q15.469 11.953 14.391 12.516Q13.313 13.078 12.68 14.086Q12.047 15.094 12 16.313Q11.953 17.531 12.516 18.586Q13.078 19.641 14.133 20.32Q15.188 21 16.477 21Q17.766 21 18.891 20.297L21.984 23.391L23.391 21.984L20.297 18.891ZM16.5 18.984Q15.469 18.984 14.742 18.258Q14.016 17.531 14.016 16.5Q14.016 15.469 14.742 14.742Q15.469 14.016 16.5 14.016Q17.531 14.016 18.258 14.742Q18.984 15.469 18.984 16.5Q18.984 17.531 18.258 18.258Q17.531 18.984 16.5 18.984Z",
  "file-undo-outline": "M14.016 2.016L6 2.016Q5.156 2.016 4.57 2.602Q3.984 3.188 3.984 3.984L3.984 20.016Q3.984 20.813 4.57 21.398Q5.156 21.984 6 21.984L18 21.984Q18.844 21.984 19.43 21.398Q20.016 20.813 20.016 20.016L20.016 8.016L14.016 2.016ZM18 20.016L6 20.016L6 3.984L12.984 3.984L12.984 9L18 9L18 20.016ZM17.016 17.625L15.844 18Q15.469 16.828 14.438 16.078Q13.406 15.328 12.141 15.328Q10.734 15.328 9.609 16.219L11.391 18L6.984 18L6.984 13.594L8.766 15.375Q10.219 14.109 12.141 14.109Q13.828 14.109 15.164 15.094Q16.5 16.078 17.016 17.625Z",
  "file-video-outline": "M14.016 2.016L20.016 8.016L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 3.984Q3.984 3.188 4.57 2.602Q5.156 2.016 6 2.016L14.016 2.016ZM18 20.016L18 9L12.984 9L12.984 3.984L6 3.984L6 20.016L18 20.016ZM15.984 18L13.5 16.313L13.5 18L8.016 18L8.016 12.984L13.5 12.984L13.5 14.719L15.984 12.984L15.984 18Z",
  "film": "M3.516 3L5.016 3L5.016 1.781Q5.016 1.453 5.25 1.219Q5.484 0.984 5.813 0.984L10.219 0.984Q10.547 0.984 10.781 1.219Q11.016 1.453 11.016 1.781L11.016 3L12.516 3Q13.125 3 13.57 3.445Q14.016 3.891 14.016 4.5L14.016 5.016L21.984 5.016L21.984 20.016L14.016 20.016L14.016 20.484Q14.016 21.141 13.57 21.563Q13.125 21.984 12.516 21.984L3.516 21.984Q2.859 21.984 2.438 21.563Q2.016 21.141 2.016 20.484L2.016 4.5Q2.016 3.891 2.438 3.445Q2.859 3 3.516 3ZM18 6.984L18 9L20.016 9L20.016 6.984L18 6.984ZM14.016 6.984L14.016 9L15.984 9L15.984 6.984L14.016 6.984ZM9.984 6.984L9.984 9L12 9L12 6.984L9.984 6.984ZM14.016 15.984L14.016 18L15.984 18L15.984 15.984L14.016 15.984ZM18 15.984L18 18L20.016 18L20.016 15.984L18 15.984ZM9.984 15.984L9.984 18L12 18L12 15.984L9.984 15.984Z",
  "filmstrip": "M18 9L15.984 9L15.984 6.984L18 6.984L18 9ZM18 12.984L15.984 12.984L15.984 11.016L18 11.016L18 12.984ZM18 17.016L15.984 17.016L15.984 15L18 15L18 17.016ZM8.016 9L6 9L6 6.984L8.016 6.984L8.016 9ZM8.016 12.984L6 12.984L6 11.016L8.016 11.016L8.016 12.984ZM8.016 17.016L6 17.016L6 15L8.016 15L8.016 17.016ZM18 3L18 5.016L15.984 5.016L15.984 3L8.016 3L8.016 5.016L6 5.016L6 3L3.984 3L3.984 21L6 21L6 18.984L8.016 18.984L8.016 21L15.984 21L15.984 18.984L18 18.984L18 21L20.016 21L20.016 3L18 3Z",
  "filter": "M14.016 12L14.016 19.875Q14.063 20.391 13.734 20.695Q13.406 21 13.008 21Q12.609 21 12.281 20.719L10.313 18.703Q9.938 18.328 9.984 17.859L9.984 12L9.984 12L4.219 4.641Q3.938 4.313 4.008 3.891Q4.078 3.469 4.383 3.234Q4.688 3 5.016 3L18.984 3Q19.313 3 19.617 3.234Q19.922 3.469 19.992 3.891Q20.063 4.313 19.781 4.641L14.016 12L14.016 12Z",
  "filter-off-outline": "M2.391 1.734L1.125 3L9 10.875L9 15.891Q8.953 16.359 9.281 16.688L13.313 20.719Q13.594 21 14.016 21Q14.438 21 14.742 20.695Q15.047 20.391 15 19.875L15 16.875L20.859 22.734L22.125 21.469L2.391 1.734ZM6.188 3L8.203 5.016L16.969 5.016L13.125 9.891L15 11.813L15 10.734L19.781 4.641Q20.063 4.313 19.992 3.891Q19.922 3.469 19.617 3.234Q19.313 3 18.984 3L6.188 3ZM11.016 12.891L12.984 14.906L12.984 17.578L11.016 15.563L11.016 12.891Z",
  "flag-outline": "M12.375 6L12.75 8.016L18 8.016L18 14.016L14.625 14.016L14.25 12L6.984 12L6.984 6L12.375 6ZM14.016 3.984L5.016 3.984L5.016 21L6.984 21L6.984 14.016L12.609 14.016L12.984 15.984L20.016 15.984L20.016 6L14.391 6L14.016 3.984Z",
  "folder": "M9.984 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 8.016Q21.984 7.172 21.398 6.586Q20.813 6 20.016 6L12 6L9.984 3.984Z",
  "folder-open-outline": "M6.094 9.984L3.984 18L3.984 8.016L21 8.016Q21 7.172 20.414 6.586Q19.828 6 18.984 6L12 6L9.984 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L18.984 20.016Q19.688 20.016 20.227 19.594Q20.766 19.172 20.906 18.516L23.203 9.984L6.094 9.984ZM18.984 18L6 18L7.594 12L20.578 12L18.984 18Z",
  "folder-outline": "M20.016 18L3.984 18L3.984 8.016L20.016 8.016L20.016 18ZM20.016 6L12 6L9.984 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 8.016Q21.984 7.172 21.398 6.586Q20.813 6 20.016 6Z",
  "format-bold": "M13.5 15.516L9.984 15.516L9.984 12.516L13.5 12.516Q14.109 12.516 14.555 12.938Q15 13.359 15 13.992Q15 14.625 14.555 15.07Q14.109 15.516 13.5 15.516ZM9.984 6.516L12.984 6.516Q13.641 6.516 14.063 6.938Q14.484 7.359 14.484 7.992Q14.484 8.625 14.063 9.07Q13.641 9.516 12.984 9.516L9.984 9.516L9.984 6.516ZM15.609 10.781Q16.313 10.266 16.781 9.516Q17.25 8.766 17.25 8.016Q17.25 6.328 16.102 5.156Q14.953 3.984 13.266 3.984L6.984 3.984L6.984 18L14.063 18Q15.609 18 16.688 16.898Q17.766 15.797 17.766 14.203Q17.766 13.078 17.18 12.164Q16.594 11.25 15.609 10.781Z",
  "format-header-2": "M3 3.984L5.016 3.984L5.016 9.984L9 9.984L9 3.984L11.016 3.984L11.016 18L9 18L9 12L5.016 12L5.016 18L3 18L3 3.984ZM21 18L15 18Q14.156 18 13.57 17.414Q12.984 16.828 12.984 16.031Q12.984 15.234 13.547 14.625L18.422 9.422Q18.984 8.859 18.984 8.016Q18.984 7.172 18.398 6.586Q17.813 6 16.992 6Q16.172 6 15.586 6.586Q15 7.172 15 8.016L12.984 8.016Q12.984 6.328 14.156 5.156Q15.328 3.984 16.992 3.984Q18.656 3.984 19.828 5.156Q21 6.328 21 7.992Q21 9.656 19.828 10.828L15 15.984L21 15.984L21 18Z",
  "format-italic": "M9.984 3.984L9.984 6.984L12.188 6.984L8.813 15L6 15L6 18L14.016 18L14.016 15L11.813 15L15.188 6.984L18 6.984L18 3.984L9.984 3.984Z",
  "format-list-bulleted": "M6.984 5.016L21 5.016L21 6.984L6.984 6.984L6.984 5.016ZM6.984 12.984L6.984 11.016L21 11.016L21 12.984L6.984 12.984ZM3.984 4.5Q4.641 4.5 5.063 4.945Q5.484 5.391 5.484 6Q5.484 6.609 5.063 7.055Q4.641 7.5 4.008 7.5Q3.375 7.5 2.93 7.055Q2.484 6.609 2.484 6Q2.484 5.391 2.93 4.945Q3.375 4.5 3.984 4.5ZM3.984 10.5Q4.641 10.5 5.063 10.945Q5.484 11.391 5.484 12Q5.484 12.609 5.063 13.055Q4.641 13.5 4.008 13.5Q3.375 13.5 2.93 13.055Q2.484 12.609 2.484 12Q2.484 11.391 2.93 10.945Q3.375 10.5 3.984 10.5ZM6.984 18.984L6.984 17.016L21 17.016L21 18.984L6.984 18.984ZM3.984 16.5Q4.641 16.5 5.063 16.945Q5.484 17.391 5.484 18Q5.484 18.609 5.063 19.055Q4.641 19.5 4.008 19.5Q3.375 19.5 2.93 19.055Q2.484 18.609 2.484 18Q2.484 17.391 2.93 16.945Q3.375 16.5 3.984 16.5Z",
  "format-list-checks": "M3 5.016L9 5.016L9 11.016L3 11.016L3 5.016ZM5.016 6.984L5.016 9L6.984 9L6.984 6.984L5.016 6.984ZM11.016 6.984L21 6.984L21 9L11.016 9L11.016 6.984ZM11.016 15L21 15L21 17.016L11.016 17.016L11.016 15ZM5.016 20.016L1.5 16.5L2.906 15.094L5.016 17.156L9.609 12.609L11.016 14.016L5.016 20.016Z",
  "format-list-numbered": "M6.984 12.984L6.984 11.016L21 11.016L21 12.984L6.984 12.984ZM6.984 18.984L6.984 17.016L21 17.016L21 18.984L6.984 18.984ZM6.984 6.984L6.984 5.016L21 5.016L21 6.984L6.984 6.984ZM3 8.016L3 5.016L2.016 5.016L2.016 3.984L3.984 3.984L3.984 8.016L3 8.016ZM2.016 17.016L2.016 15.984L5.016 15.984L5.016 20.016L2.016 20.016L2.016 18.984L3.984 18.984L3.984 18.516L3 18.516L3 17.484L3.984 17.484L3.984 17.016L2.016 17.016ZM4.266 9.984Q4.547 9.984 4.781 10.219Q5.016 10.453 5.016 10.758Q5.016 11.063 4.781 11.25L3.141 12.984L5.016 12.984L5.016 14.016L2.016 14.016L2.016 13.078L3.984 11.016L2.016 11.016L2.016 9.984L4.266 9.984Z",
  "format-pilcrow": "M9.984 11.016Q8.344 11.016 7.172 9.844Q6 8.672 6 7.008Q6 5.344 7.172 4.172Q8.344 3 9.984 3L18 3L18 5.016L15.984 5.016L15.984 21L14.016 21L14.016 5.016L12 5.016L12 21L9.984 21L9.984 11.016Z",
  "format-quote-close": "M14.016 17.016L17.016 17.016L18.984 12.984L18.984 6.984L12.984 6.984L12.984 12.984L15.984 12.984L14.016 17.016ZM6 17.016L9 17.016L11.016 12.984L11.016 6.984L5.016 6.984L5.016 12.984L8.016 12.984L6 17.016Z",
  "format-strikethrough": "M3 14.016L21 14.016L21 12L3 12L3 14.016ZM5.016 3.984L5.016 6.984L9.984 6.984L9.984 9.984L14.016 9.984L14.016 6.984L18.984 6.984L18.984 3.984L5.016 3.984ZM9.984 18.984L14.016 18.984L14.016 15.984L9.984 15.984L9.984 18.984Z",
  "fullscreen": "M5.016 5.016L9.984 5.016L9.984 6.984L6.984 6.984L6.984 9.984L5.016 9.984L5.016 5.016ZM14.016 5.016L18.984 5.016L18.984 9.984L17.016 9.984L17.016 6.984L14.016 6.984L14.016 5.016ZM17.016 14.016L18.984 14.016L18.984 18.984L14.016 18.984L14.016 17.016L17.016 17.016L17.016 14.016ZM9.984 17.016L9.984 18.984L5.016 18.984L5.016 14.016L6.984 14.016L6.984 17.016L9.984 17.016Z",
  "gamepad": "M16.5 9L13.5 12L16.5 15L21.984 15L21.984 9L16.5 9ZM9 16.5L9 21.984L15 21.984L15 16.5L12 13.5L9 16.5ZM7.5 9L2.016 9L2.016 15L7.5 15L10.5 12L7.5 9ZM15 7.5L15 2.016L9 2.016L9 7.5L12 10.5L15 7.5Z",
  "gamepad-variant-outline": "M6 9L8.016 9L8.016 11.016L9.984 11.016L9.984 12.984L8.016 12.984L8.016 15L6 15L6 12.984L3.984 12.984L3.984 11.016L6 11.016L6 9ZM18.516 9Q19.125 9 19.57 9.445Q20.016 9.891 20.016 10.5Q20.016 11.109 19.57 11.555Q19.125 12 18.492 12Q17.859 12 17.438 11.555Q17.016 11.109 17.016 10.5Q17.016 9.891 17.438 9.445Q17.859 9 18.516 9ZM15.516 12Q16.125 12 16.57 12.445Q17.016 12.891 17.016 13.5Q17.016 14.109 16.57 14.555Q16.125 15 15.492 15Q14.859 15 14.438 14.555Q14.016 14.109 14.016 13.5Q14.016 12.891 14.438 12.445Q14.859 12 15.516 12ZM17.016 5.016Q18.891 5.016 20.508 5.953Q22.125 6.891 23.063 8.484Q24 10.078 24 12Q24 13.922 23.063 15.516Q22.125 17.109 20.508 18.047Q18.891 18.984 17.016 18.984Q15.563 18.984 14.273 18.445Q12.984 17.906 12 16.922Q11.016 17.906 9.727 18.445Q8.438 18.984 6.984 18.984Q5.109 18.984 3.492 18.047Q1.875 17.109 0.938 15.516Q0 13.922 0 12Q0 10.078 0.938 8.484Q1.875 6.891 3.492 5.953Q5.109 5.016 6.984 5.016L17.016 5.016ZM6.984 6.984Q5.625 6.984 4.477 7.664Q3.328 8.344 2.672 9.492Q2.016 10.641 2.016 12Q2.016 13.359 2.672 14.508Q3.328 15.656 4.477 16.336Q5.625 17.016 6.984 17.016Q8.203 17.016 9.258 16.477Q10.313 15.938 11.016 15L12.984 15Q13.688 15.938 14.742 16.477Q15.797 17.016 17.016 17.016Q18.375 17.016 19.523 16.336Q20.672 15.656 21.328 14.508Q21.984 13.359 21.984 12Q21.984 10.641 21.328 9.492Q20.672 8.344 19.523 7.664Q18.375 6.984 17.016 6.984L6.984 6.984Z",
  "github": "M12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 15.281 3.914 17.883Q5.813 20.484 8.859 21.516Q9.188 21.563 9.352 21.398Q9.516 21.234 9.516 21L9.516 19.313Q7.781 19.688 6.797 18.844Q6.281 18.469 6.141 17.953L6.141 17.953Q5.953 17.438 5.625 17.063Q5.438 16.781 5.203 16.641L5.016 16.5Q4.641 16.219 4.641 16.078Q4.641 15.938 4.875 15.938L5.109 15.891Q5.719 15.938 6.234 16.453Q6.516 16.688 6.609 16.922L6.609 16.922Q7.219 17.906 8.203 18Q8.813 18.047 9.563 17.766Q9.656 16.875 10.172 16.406Q8.109 16.172 7.078 15.281Q5.625 14.063 5.625 11.484Q5.625 9.938 6.656 8.813Q6.469 8.391 6.469 7.875Q6.375 7.031 6.75 6.141L7.031 6.141Q7.406 6.141 7.922 6.328Q8.672 6.609 9.516 7.172Q10.688 6.844 12 6.844Q13.313 6.844 14.484 7.172Q15.703 6.375 16.594 6.188Q17.063 6.094 17.25 6.141L17.25 6.141Q17.625 7.031 17.531 7.875Q17.531 8.391 17.344 8.813Q18.375 9.938 18.375 11.484Q18.375 14.109 16.922 15.281Q15.844 16.172 13.828 16.406Q14.484 17.016 14.484 18.281L14.484 21Q14.484 21.234 14.648 21.398Q14.813 21.563 15.188 21.516Q18.188 20.484 20.086 17.883Q21.984 15.281 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016Z",
  "hammer": "M2.016 19.641L13.453 8.203L12.703 7.5L14.156 6.047L12 3.891Q12.891 3 14.133 3Q15.375 3 16.266 3.891L19.875 7.5L18.469 8.906L21.281 8.906L21.984 9.609L18.469 13.219L17.719 12.516L17.719 9.609L16.266 11.063L15.563 10.313L4.125 21.75L2.016 19.641Z",
  "heart": "M12 21.328L10.547 20.016Q7.313 17.109 6.047 15.797Q4.031 13.734 3.094 12.141Q2.016 10.313 2.016 8.484Q2.016 6.984 2.742 5.719Q3.469 4.453 4.734 3.727Q6 3 7.5 3Q8.813 3 9.984 3.563Q11.156 4.125 12 5.063Q12.844 4.125 14.016 3.563Q15.188 3 16.5 3Q18 3 19.266 3.727Q20.531 4.453 21.258 5.719Q21.984 6.984 21.984 8.484Q21.984 10.313 20.906 12.141Q19.969 13.734 17.953 15.797Q16.688 17.109 13.453 20.016L12 21.328Z",
  "heart-outline": "M12.094 18.563L12 18.656L11.906 18.563Q8.906 15.844 7.734 14.672Q5.859 12.797 4.969 11.438Q3.984 9.891 3.984 8.484Q3.984 6.984 4.992 6Q6 5.016 7.5 5.016Q8.672 5.016 9.68 5.672Q10.688 6.328 11.063 7.359L12.938 7.359Q13.313 6.328 14.32 5.672Q15.328 5.016 16.5 5.016Q18 5.016 19.008 6Q20.016 6.984 20.016 8.484Q20.016 9.891 19.031 11.438Q18.141 12.797 16.266 14.672Q15.094 15.844 12.094 18.563ZM16.5 3Q15.188 3 14.016 3.563Q12.844 4.125 12 5.063Q11.156 4.125 9.984 3.563Q8.813 3 7.5 3Q6 3 4.734 3.727Q3.469 4.453 2.742 5.719Q2.016 6.984 2.016 8.484Q2.016 10.313 3.094 12.141Q4.031 13.734 6.047 15.797Q7.313 17.109 10.547 20.016L12 21.328L13.453 20.016Q16.688 17.109 17.953 15.797Q19.969 13.734 20.906 12.141Q21.984 10.313 21.984 8.484Q21.984 6.984 21.258 5.719Q20.531 4.453 19.266 3.727Q18 3 16.5 3Z",
  "heart-pulse": "M7.5 3.984Q6 3.984 4.734 4.734Q3.469 5.484 2.742 6.75Q2.016 8.016 2.016 9.516Q2.016 10.172 2.203 11.016L6.281 11.016L7.547 7.641Q7.734 7.219 8.109 7.078Q8.484 6.938 8.859 7.078Q9.234 7.219 9.422 7.641L11.484 12.984L12.094 11.578Q12.188 11.344 12.445 11.18Q12.703 11.016 12.984 11.016L21.797 11.016Q21.984 10.172 21.984 9.516Q21.984 8.016 21.258 6.75Q20.531 5.484 19.266 4.734Q18 3.984 16.5 3.984Q15.141 3.984 13.945 4.617Q12.75 5.25 12 6.328Q11.25 5.25 10.055 4.617Q8.859 3.984 7.5 3.984L7.5 3.984ZM3 12.516Q2.578 12.516 2.297 12.797Q2.016 13.078 2.016 13.5Q2.016 13.922 2.297 14.203Q2.578 14.484 3 14.484L5.438 14.484L11.016 20.016Q11.578 20.484 11.789 20.602Q12 20.719 12.211 20.602Q12.422 20.484 12.984 20.016L18.563 14.484L21 14.484Q21.422 14.484 21.703 14.203Q21.984 13.922 21.984 13.5Q21.984 13.078 21.703 12.797Q21.422 12.516 21 12.516L13.406 12.516L12.469 14.813Q12.281 15.281 11.883 15.445Q11.484 15.609 11.109 15.422Q10.734 15.234 10.547 14.813L8.484 9.516L7.547 11.813Q7.406 12.141 7.172 12.328Q6.938 12.516 6.609 12.516L3 12.516Z",
  "help-circle": "M15.047 11.25L14.156 12.188Q13.547 12.797 13.313 13.313Q12.984 13.969 12.984 15L11.016 15L11.016 14.484Q11.016 12.844 12.188 11.672L13.406 10.406Q14.016 9.844 14.016 9Q14.016 8.156 13.43 7.57Q12.844 6.984 12 6.984Q11.156 6.984 10.57 7.57Q9.984 8.156 9.984 9L8.016 9Q8.016 7.359 9.188 6.188Q10.359 5.016 12 5.016Q13.641 5.016 14.813 6.188Q15.984 7.359 15.984 9Q15.984 10.313 15.047 11.25ZM12.984 18.984L11.016 18.984L11.016 17.016L12.984 17.016L12.984 18.984ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 9.281 20.648 6.984Q19.313 4.688 17.016 3.352Q14.719 2.016 12 2.016Z",
  "help-circle-outline": "M11.016 18L12.984 18L12.984 15.984L11.016 15.984L11.016 18ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016ZM12 20.016Q9.844 20.016 7.992 18.938Q6.141 17.859 5.063 16.008Q3.984 14.156 3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Q14.156 3.984 16.008 5.063Q17.859 6.141 18.938 7.992Q20.016 9.844 20.016 12Q20.016 14.156 18.938 16.008Q17.859 17.859 16.008 18.938Q14.156 20.016 12 20.016ZM12 6Q10.359 6 9.188 7.172Q8.016 8.344 8.016 9.984L9.984 9.984Q9.984 9.188 10.57 8.602Q11.156 8.016 12 8.016Q12.844 8.016 13.43 8.602Q14.016 9.188 14.016 9.984Q14.016 10.594 13.641 11.063Q13.406 11.344 12.75 11.813Q11.906 12.469 11.578 12.984Q11.016 13.781 11.016 15L12.984 15Q12.984 14.25 13.453 13.641Q13.734 13.266 14.484 12.609Q15.234 11.953 15.516 11.531Q15.984 10.875 15.984 9.984Q15.984 8.344 14.813 7.172Q13.641 6 12 6Z",
  "history": "M13.5 8.016L12 8.016L12 12.984L16.266 15.563L17.016 14.344L13.5 12.234L13.5 8.016ZM12.984 3Q10.547 3 8.484 4.219Q6.422 5.438 5.203 7.5Q3.984 9.563 3.984 12L0.984 12L4.969 16.031L9 12L6 12Q6 10.078 6.938 8.484Q7.875 6.891 9.492 5.953Q11.109 5.016 12.984 5.016Q14.391 5.016 15.68 5.531Q16.969 6.047 17.953 7.031Q18.938 8.016 19.477 9.305Q20.016 10.594 20.016 12Q20.016 13.922 19.055 15.516Q18.094 17.109 16.5 18.047Q14.906 18.984 12.984 18.984Q11.578 18.984 10.313 18.445Q9.047 17.906 8.063 16.922L6.656 18.375Q7.875 19.594 9.516 20.297Q11.156 21 12.984 21Q15.422 21 17.508 19.781Q19.594 18.563 20.789 16.5Q21.984 14.438 21.984 12Q21.984 9.563 20.789 7.5Q19.594 5.438 17.508 4.219Q15.422 3 12.984 3Z",
  "home": "M9.984 20.016L9.984 14.016L14.016 14.016L14.016 20.016L18.984 20.016L18.984 12L21.984 12L12 3L2.016 12L5.016 12L5.016 20.016L9.984 20.016Z",
  "image": "M8.484 13.5L11.016 16.5L14.484 12L18.984 18L5.016 18L8.484 13.5ZM21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984Z",
  "image-edit-outline": "M22.688 14.297L21.703 15.281L19.688 13.313L20.719 12.281Q20.906 12.094 21.094 12.094Q21.281 12.094 21.516 12.281L22.781 13.594Q22.875 13.781 22.852 13.969Q22.828 14.156 22.688 14.297ZM12.984 19.922L12.984 21.984L15.094 21.984L21.188 15.891L19.219 13.922L12.984 19.922ZM11.203 15.844L9.234 13.453L6.516 17.016L13.125 17.016L15.656 14.531L13.969 12.281L11.203 15.844ZM11.016 19.922L11.016 19.031L11.063 18.984L5.016 18.984L5.016 5.016L18.984 5.016L18.984 11.297L21 9.375L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L11.016 21L11.016 19.922Z",
  "image-filter-hdr": "M14.016 6L10.266 11.016L13.078 14.813L11.484 15.984L6.984 9.984L0.984 18L23.016 18L14.016 6Z",
  "image-multiple-outline": "M21 17.016L6.984 17.016L6.984 3L21 3L21 17.016ZM21 0.984L6.984 0.984Q6.188 0.984 5.602 1.57Q5.016 2.156 5.016 3L5.016 17.016Q5.016 17.813 5.602 18.398Q6.188 18.984 6.984 18.984L21 18.984Q21.844 18.984 22.43 18.398Q23.016 17.813 23.016 17.016L23.016 3Q23.016 2.156 22.43 1.57Q21.844 0.984 21 0.984ZM3 5.016L0.984 5.016L0.984 21Q0.984 21.844 1.57 22.43Q2.156 23.016 3 23.016L18.984 23.016L18.984 21L3 21L3 5.016ZM15.938 10.313L13.219 13.828L11.25 11.484L8.484 15L19.5 15L15.938 10.313Z",
  "image-off-outline": "M21.984 20.719L3.281 2.016L2.016 3.281L3 4.313L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L19.688 21L20.719 21.984L21.984 20.719ZM5.016 18.984L5.016 6.281L12.609 13.922L11.109 15.797L9 13.078L6 17.016L15.703 17.016L17.719 18.984L5.016 18.984ZM8.813 5.016L6.797 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 17.203L18.984 15.188L18.984 5.016L8.813 5.016Z",
  "image-outline": "M18.984 18.984L5.016 18.984L5.016 5.016L18.984 5.016L18.984 18.984ZM18.984 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3ZM13.969 12.281L11.203 15.844L9.234 13.453L6.516 17.016L17.484 17.016L13.969 12.281Z",
  "image-plus": "M18 15L18 18L15 18L15 20.016L18 20.016L18 23.016L20.016 23.016L20.016 20.016L23.016 20.016L23.016 18L20.016 18L20.016 15L18 15ZM13.313 21L5.016 21Q4.172 21 3.586 20.414Q3 19.828 3 18.984L3 5.016Q3 4.172 3.586 3.586Q4.172 3 5.016 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 13.313Q20.109 12.984 18.984 12.984Q17.25 12.984 15.891 13.922L14.484 12L11.016 16.5L8.484 13.5L5.016 18L13.078 18Q12.984 18.281 12.984 18.984Q12.984 20.109 13.313 21Z",
  "image-remove-outline": "M12.984 18.984Q12.984 20.016 13.359 21L5.016 21Q4.172 21 3.586 20.414Q3 19.828 3 18.984L3 5.016Q3 4.172 3.586 3.586Q4.172 3 5.016 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 13.359Q20.016 12.984 18.984 12.984L18.984 5.016L5.016 5.016L5.016 18.984L12.984 18.984ZM11.203 15.844L9.234 13.453L6.516 17.016L13.359 17.016Q13.969 15.281 15.422 14.203L13.969 12.281L11.203 15.844ZM22.547 16.875L21.141 15.469L18.984 17.578L16.875 15.469L15.469 16.875L17.578 18.984L15.469 21.141L16.875 22.547L18.984 20.391L21.141 22.547L22.547 21.141L20.391 18.984L22.547 16.875Z",
  "inbox": "M18.984 15L15 15Q15 16.266 14.133 17.133Q13.266 18 12 18Q10.734 18 9.867 17.133Q9 16.266 9 15L5.016 15L5.016 5.016L18.984 5.016L18.984 15ZM18.984 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3Z",
  "information": "M12.984 9L11.016 9L11.016 6.984L12.984 6.984L12.984 9ZM12.984 17.016L11.016 17.016L11.016 11.016L12.984 11.016L12.984 17.016ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016Z",
  "information-outline": "M11.016 9L12.984 9L12.984 6.984L11.016 6.984L11.016 9ZM12 20.016Q9.844 20.016 7.992 18.938Q6.141 17.859 5.063 16.008Q3.984 14.156 3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Q14.156 3.984 16.008 5.063Q17.859 6.141 18.938 7.992Q20.016 9.844 20.016 12Q20.016 14.156 18.938 16.008Q17.859 17.859 16.008 18.938Q14.156 20.016 12 20.016ZM12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016ZM11.016 17.016L12.984 17.016L12.984 11.016L11.016 11.016L11.016 17.016Z",
  "key": "M6.984 14.016Q6.188 14.016 5.602 13.43Q5.016 12.844 5.016 12Q5.016 11.156 5.602 10.57Q6.188 9.984 7.008 9.984Q7.828 9.984 8.414 10.57Q9 11.156 9 12Q9 12.844 8.414 13.43Q7.828 14.016 6.984 14.016ZM12.609 9.984Q12 8.25 10.453 7.125Q8.906 6 6.984 6Q5.391 6 4.008 6.82Q2.625 7.641 1.805 9Q0.984 10.359 0.984 12Q0.984 13.641 1.805 15Q2.625 16.359 4.008 17.18Q5.391 18 6.984 18Q8.906 18 10.453 16.875Q12 15.75 12.609 14.016L15.984 14.016L15.984 18L20.016 18L20.016 14.016L23.016 14.016L23.016 9.984L12.609 9.984Z",
  "key-outline": "M21 18L15 18L15 15L13.313 15Q12.469 16.781 10.734 17.883Q9 18.984 7.031 18.984Q5.063 18.984 3.469 18.047Q1.875 17.109 0.938 15.516Q0 13.922 0 12Q0 10.078 0.938 8.484Q1.875 6.891 3.469 5.953Q5.063 5.016 7.031 5.016Q9 5.016 10.734 6.117Q12.469 7.219 13.313 9L24 9L24 15L21 15L21 18ZM17.016 15.984L18.984 15.984L18.984 12.984L21.984 12.984L21.984 11.016L11.906 11.016L11.719 10.313Q11.156 8.813 9.867 7.898Q8.578 6.984 6.984 6.984Q5.625 6.984 4.477 7.664Q3.328 8.344 2.672 9.492Q2.016 10.641 2.016 12Q2.016 13.359 2.672 14.508Q3.328 15.656 4.477 16.336Q5.625 17.016 6.984 17.016Q8.578 17.016 9.867 16.102Q11.156 15.188 11.719 13.688L11.906 12.984L17.016 12.984L17.016 15.984ZM6.984 15Q5.719 15 4.852 14.133Q3.984 13.266 3.984 12Q3.984 10.734 4.852 9.867Q5.719 9 7.008 9Q8.297 9 9.141 9.867Q9.984 10.734 9.984 12Q9.984 13.266 9.141 14.133Q8.297 15 6.984 15ZM6.984 11.016Q6.563 11.016 6.281 11.273Q6 11.531 6 12Q6 12.469 6.281 12.727Q6.563 12.984 7.008 12.984Q7.453 12.984 7.734 12.727Q8.016 12.469 8.016 12Q8.016 11.531 7.734 11.273Q7.453 11.016 6.984 11.016Z",
  "laptop": "M3.984 6L20.016 6L20.016 15.984L3.984 15.984L3.984 6ZM20.016 18Q20.813 18 21.398 17.414Q21.984 16.828 21.984 15.984L21.984 6Q21.984 5.156 21.398 4.57Q20.813 3.984 20.016 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 15.984Q2.016 16.828 2.602 17.414Q3.188 18 3.984 18L0 18L0 20.016L24 20.016L24 18L20.016 18Z",
  "link": "M3.891 12Q3.891 10.734 4.805 9.82Q5.719 8.906 6.984 8.906L11.016 8.906L11.016 6.984L6.984 6.984Q5.625 6.984 4.477 7.664Q3.328 8.344 2.672 9.492Q2.016 10.641 2.016 12Q2.016 13.359 2.672 14.508Q3.328 15.656 4.477 16.336Q5.625 17.016 6.984 17.016L11.016 17.016L11.016 15.094L6.984 15.094Q5.719 15.094 4.805 14.18Q3.891 13.266 3.891 12ZM8.016 12.984L15.984 12.984L15.984 11.016L8.016 11.016L8.016 12.984ZM17.016 6.984L12.984 6.984L12.984 8.906L17.016 8.906Q18.281 8.906 19.195 9.82Q20.109 10.734 20.109 12Q20.109 13.266 19.195 14.18Q18.281 15.094 17.016 15.094L12.984 15.094L12.984 17.016L17.016 17.016Q18.375 17.016 19.523 16.336Q20.672 15.656 21.328 14.508Q21.984 13.359 21.984 12Q21.984 10.641 21.328 9.492Q20.672 8.344 19.523 7.664Q18.375 6.984 17.016 6.984Z",
  "link-variant": "M10.594 13.406Q10.875 13.688 10.875 14.109Q10.875 14.531 10.594 14.836Q10.313 15.141 9.891 15.141Q9.469 15.141 9.188 14.813Q8.203 13.875 7.875 12.586Q7.547 11.297 7.875 10.008Q8.203 8.719 9.188 7.781L9.188 7.781L12.703 4.219Q13.688 3.281 14.977 2.93Q16.266 2.578 17.555 2.93Q18.844 3.281 19.781 4.219Q20.719 5.156 21.07 6.445Q21.422 7.734 21.07 9.023Q20.719 10.313 19.781 11.297L18.281 12.797Q18.328 11.531 17.906 10.359L18.375 9.891Q19.266 9 19.266 7.758Q19.266 6.516 18.375 5.625Q17.484 4.734 16.242 4.734Q15 4.734 14.109 5.625L10.594 9.188Q9.703 10.031 9.703 11.273Q9.703 12.516 10.594 13.406ZM13.406 9.188Q13.688 8.859 14.109 8.859Q14.531 8.859 14.813 9.188Q15.797 10.125 16.125 11.414Q16.453 12.703 16.125 13.992Q15.797 15.281 14.813 16.219L11.297 19.781Q10.313 20.719 9.023 21.07Q7.734 21.422 6.445 21.07Q5.156 20.719 4.219 19.781Q3.281 18.844 2.93 17.555Q2.578 16.266 2.93 14.977Q3.281 13.688 4.219 12.703L5.719 11.203Q5.672 12.469 6.094 13.641L5.625 14.109Q4.734 15 4.734 16.242Q4.734 17.484 5.625 18.375Q6.516 19.266 7.758 19.266Q9 19.266 9.891 18.375L13.406 14.813Q14.297 13.969 14.297 12.727Q14.297 11.484 13.406 10.594Q13.125 10.313 13.125 9.891Q13.125 9.469 13.406 9.188Z",
  "loading": "M12 3.984L12 2.016Q10.031 2.016 8.18 2.766Q6.328 3.516 4.922 4.922Q3.516 6.328 2.766 8.18Q2.016 10.031 2.016 12L3.984 12Q3.984 9.844 5.063 7.992Q6.141 6.141 7.992 5.063Q9.844 3.984 12 3.984Z",
  "lock": "M12 17.016Q12.844 17.016 13.43 16.43Q14.016 15.844 14.016 15Q14.016 14.156 13.43 13.57Q12.844 12.984 12 12.984Q11.156 12.984 10.57 13.57Q9.984 14.156 9.984 15Q9.984 15.844 10.57 16.43Q11.156 17.016 12 17.016ZM18 8.016Q18.844 8.016 19.43 8.602Q20.016 9.188 20.016 9.984L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 9.984Q3.984 9.188 4.57 8.602Q5.156 8.016 6 8.016L6.984 8.016L6.984 6Q6.984 4.641 7.664 3.492Q8.344 2.344 9.492 1.664Q10.641 0.984 12 0.984Q13.359 0.984 14.508 1.664Q15.656 2.344 16.336 3.492Q17.016 4.641 17.016 6L17.016 8.016L18 8.016ZM12 3Q10.734 3 9.867 3.867Q9 4.734 9 6L9 8.016L15 8.016L15 6Q15 4.734 14.133 3.867Q13.266 3 12 3Z",
  "lock-outline": "M12 17.016Q11.156 17.016 10.57 16.43Q9.984 15.844 9.984 15Q9.984 14.156 10.57 13.57Q11.156 12.984 12 12.984Q12.844 12.984 13.43 13.57Q14.016 14.156 14.016 15Q14.016 15.844 13.43 16.43Q12.844 17.016 12 17.016ZM18 20.016L18 9.984L6 9.984L6 20.016L18 20.016ZM18 8.016Q18.844 8.016 19.43 8.602Q20.016 9.188 20.016 9.984L20.016 20.016Q20.016 20.813 19.43 21.398Q18.844 21.984 18 21.984L6 21.984Q5.156 21.984 4.57 21.398Q3.984 20.813 3.984 20.016L3.984 9.984Q3.984 9.188 4.57 8.602Q5.156 8.016 6 8.016L6.984 8.016L6.984 6Q6.984 4.641 7.664 3.492Q8.344 2.344 9.492 1.664Q10.641 0.984 12 0.984Q13.359 0.984 14.508 1.664Q15.656 2.344 16.336 3.492Q17.016 4.641 17.016 6L17.016 8.016L18 8.016ZM12 3Q10.734 3 9.867 3.867Q9 4.734 9 6L9 8.016L15 8.016L15 6Q15 4.734 14.133 3.867Q13.266 3 12 3Z",
  "logout": "M15.984 17.016L15.984 14.016L9 14.016L9 9.984L15.984 9.984L15.984 6.984L21 12L15.984 17.016ZM14.016 2.016Q14.813 2.016 15.398 2.602Q15.984 3.188 15.984 3.984L15.984 6L14.016 6L14.016 3.984L5.016 3.984L5.016 20.016L14.016 20.016L14.016 18L15.984 18L15.984 20.016Q15.984 20.813 15.398 21.398Q14.813 21.984 14.016 21.984L5.016 21.984Q4.172 21.984 3.586 21.398Q3 20.813 3 20.016L3 3.984Q3 3.188 3.586 2.602Q4.172 2.016 5.016 2.016L14.016 2.016Z",
  "magnify": "M9.516 3Q11.25 3 12.75 3.867Q14.25 4.734 15.117 6.234Q15.984 7.734 15.984 9.516Q15.984 11.906 14.438 13.734L14.719 14.016L15.516 14.016L20.484 18.984L18.984 20.484L14.016 15.516L14.016 14.719L13.734 14.438Q11.906 15.984 9.516 15.984Q7.734 15.984 6.234 15.117Q4.734 14.25 3.867 12.75Q3 11.25 3 9.492Q3 7.734 3.867 6.234Q4.734 4.734 6.234 3.867Q7.734 3 9.516 3ZM9.516 5.016Q7.641 5.016 6.328 6.328Q5.016 7.641 5.016 9.516Q5.016 11.391 6.328 12.703Q7.641 14.016 9.516 14.016Q11.391 14.016 12.703 12.703Q14.016 11.391 14.016 9.516Q14.016 7.641 12.703 6.328Q11.391 5.016 9.516 5.016Z",
  "map-marker-outline": "M12 6.516Q13.031 6.516 13.758 7.242Q14.484 7.969 14.484 9Q14.484 10.031 13.758 10.758Q13.031 11.484 12 11.484Q10.969 11.484 10.242 10.758Q9.516 10.031 9.516 9Q9.516 7.969 10.242 7.242Q10.969 6.516 12 6.516ZM12 2.016Q13.922 2.016 15.516 2.953Q17.109 3.891 18.047 5.484Q18.984 7.078 18.984 9Q18.984 11.344 17.203 14.719Q15.891 17.109 13.828 19.781Q12.797 21.141 12 21.984L12 21.984L10.922 20.719Q9.609 19.078 8.484 17.484Q6.984 15.188 6.094 13.266Q5.016 10.828 5.016 8.953Q5.016 7.078 5.953 5.484Q6.891 3.891 8.484 2.953Q10.078 2.016 12 2.016ZM12 3.984Q10.641 3.984 9.492 4.664Q8.344 5.344 7.664 6.492Q6.984 7.641 6.984 9Q6.984 9.797 7.172 10.453Q7.5 11.719 8.484 13.453Q9.703 15.656 12 18.703Q14.297 15.656 15.516 13.453Q16.5 11.719 16.828 10.453Q17.016 9.797 17.016 9Q17.016 7.641 16.336 6.492Q15.656 5.344 14.508 4.664Q13.359 3.984 12 3.984Z",
  "marker": "M18.516 1.172Q17.672 1.172 17.063 1.734L11.25 7.547L16.922 13.219L22.734 7.406Q23.297 6.797 23.297 5.977Q23.297 5.156 22.734 4.547L19.875 1.734Q19.313 1.172 18.516 1.172ZM10.313 8.484L4.359 14.438Q3.75 15.047 3.75 15.867Q3.75 16.688 4.359 17.297L0.656 21L6.328 21L7.172 20.156Q7.781 20.719 8.602 20.719Q9.422 20.719 9.984 20.109L15.938 14.156L10.313 8.484Z",
  "menu": "M3 6L21 6L21 8.016L3 8.016L3 6ZM3 11.016L21 11.016L21 12.984L3 12.984L3 11.016ZM3 15.984L21 15.984L21 18L3 18L3 15.984Z",
  "message": "M20.016 2.016L3.984 2.016Q3.188 2.016 2.602 2.602Q2.016 3.188 2.016 3.984L2.016 21.984L6 18L20.016 18Q20.813 18 21.398 17.414Q21.984 16.828 21.984 15.984L21.984 3.984Q21.984 3.188 21.398 2.602Q20.813 2.016 20.016 2.016Z",
  "message-alert-outline": "M12.984 9.984L11.016 9.984L11.016 6L12.984 6L12.984 9.984ZM12.984 12L11.016 12L11.016 14.016L12.984 14.016L12.984 12ZM21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L6 18L2.016 21.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984ZM20.016 3.984L3.984 3.984L3.984 17.203L5.203 15.984L20.016 15.984L20.016 3.984Z",
  "message-outline": "M20.016 2.016L3.984 2.016Q3.188 2.016 2.602 2.602Q2.016 3.188 2.016 3.984L2.016 21.984L6 18L20.016 18Q20.813 18 21.398 17.414Q21.984 16.828 21.984 15.984L21.984 3.984Q21.984 3.188 21.398 2.602Q20.813 2.016 20.016 2.016ZM20.016 15.984L5.203 15.984L3.984 17.203L3.984 3.984L20.016 3.984L20.016 15.984Z",
  "microphone-outline": "M17.297 11.016Q17.297 12.469 16.57 13.617Q15.844 14.766 14.602 15.422Q13.359 16.078 12 16.078Q10.641 16.078 9.398 15.422Q8.156 14.766 7.43 13.617Q6.703 12.469 6.703 11.016L5.016 11.016Q5.016 12.656 5.813 14.109Q6.609 15.563 7.992 16.523Q9.375 17.484 11.016 17.719L11.016 21L12.984 21L12.984 17.719Q14.625 17.484 16.008 16.523Q17.391 15.563 18.188 14.109Q18.984 12.656 18.984 11.016L17.297 11.016ZM10.781 4.922Q10.781 4.406 11.133 4.055Q11.484 3.703 12 3.703Q12.516 3.703 12.867 4.055Q13.219 4.406 13.219 4.922L13.172 11.109Q13.172 11.578 12.844 11.93Q12.516 12.281 12 12.281Q11.484 12.281 11.133 11.93Q10.781 11.578 10.781 11.109L10.781 4.922ZM12 14.016Q13.266 14.016 14.133 13.125Q15 12.234 15 11.016L15 5.016Q15 3.75 14.133 2.883Q13.266 2.016 12 2.016Q10.734 2.016 9.867 2.883Q9 3.75 9 5.016L9 11.016Q9 12.234 9.867 13.125Q10.734 14.016 12 14.016Z",
  "monitor": "M21 15.984L3 15.984L3 3.984L21 3.984L21 15.984ZM21 2.016L3 2.016Q2.156 2.016 1.57 2.602Q0.984 3.188 0.984 3.984L0.984 15.984Q0.984 16.828 1.57 17.414Q2.156 18 3 18L9.984 18L9.984 20.016L8.016 20.016L8.016 21.984L15.984 21.984L15.984 20.016L14.016 20.016L14.016 18L21 18Q21.844 18 22.43 17.414Q23.016 16.828 23.016 15.984L23.016 3.984Q23.016 3.188 22.43 2.602Q21.844 2.016 21 2.016Z",
  "music": "M21 3L21 15.516Q21 16.969 19.969 17.977Q18.938 18.984 17.484 18.984Q16.031 18.984 15.023 17.977Q14.016 16.969 14.016 15.516Q14.016 14.063 15.023 13.031Q16.031 12 17.484 12Q18.281 12 18.984 12.328L18.984 6.469L9 8.578L9 17.484Q9 18.938 7.969 19.969Q6.938 21 5.484 21Q4.031 21 3.023 19.969Q2.016 18.938 2.016 17.484Q2.016 16.031 3.023 15.023Q4.031 14.016 5.484 14.016Q6.281 14.016 6.984 14.344L6.984 6L21 3Z",
  "music-note-outline": "M12 3L12 13.547Q10.828 12.891 9.469 13.055Q8.109 13.219 7.148 14.18Q6.188 15.141 6.023 16.5Q5.859 17.859 6.539 19.031Q7.219 20.203 8.484 20.719Q9.75 21.234 11.063 20.883Q12.375 20.531 13.195 19.453Q14.016 18.375 14.016 17.016L14.016 6.984L18 6.984L18 3L12 3ZM9.984 18.984Q9.188 18.984 8.602 18.398Q8.016 17.813 8.016 16.992Q8.016 16.172 8.602 15.586Q9.188 15 10.008 15Q10.828 15 11.414 15.586Q12 16.172 12 16.992Q12 17.813 11.414 18.398Q10.828 18.984 9.984 18.984Z",
  "note-text-outline": "M15 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 9L15 3ZM18.984 18.984L5.016 18.984L5.016 5.016L14.016 5.016L14.016 9.984L18.984 9.984L18.984 18.984ZM17.016 14.016L6.984 14.016L6.984 12L17.016 12L17.016 14.016ZM14.016 17.016L6.984 17.016L6.984 15L14.016 15L14.016 17.016Z",
  "notebook-outline": "M17.016 3.984L17.016 9.984L15 8.016L12.984 9.984L12.984 3.984L9 3.984L9 20.016L18.984 20.016L18.984 3.984L17.016 3.984ZM3 6.984L3 5.016L5.016 5.016L5.016 3.984Q5.016 3.188 5.602 2.602Q6.188 2.016 6.984 2.016L18.984 2.016Q19.781 2.016 20.391 2.625Q21 3.234 21 3.984L21 20.016Q21 20.766 20.391 21.375Q19.781 21.984 18.984 21.984L6.984 21.984Q6.234 21.984 5.625 21.375Q5.016 20.766 5.016 20.016L5.016 18.984L3 18.984L3 17.016L5.016 17.016L5.016 12.984L3 12.984L3 11.016L5.016 11.016L5.016 6.984L3 6.984ZM5.016 5.016L5.016 6.984L6.984 6.984L6.984 5.016L5.016 5.016ZM5.016 18.984L6.984 18.984L6.984 17.016L5.016 17.016L5.016 18.984ZM5.016 12.984L6.984 12.984L6.984 11.016L5.016 11.016L5.016 12.984Z",
  "open-in-new": "M14.016 3L14.016 5.016L17.578 5.016L7.781 14.813L9.188 16.219L18.984 6.422L18.984 9.984L21 9.984L21 3L14.016 3ZM18.984 18.984L5.016 18.984L5.016 5.016L12 5.016L12 3L5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 12L18.984 12L18.984 18.984Z",
  "palette": "M17.484 12Q16.875 12 16.43 11.555Q15.984 11.109 15.984 10.5Q15.984 9.891 16.43 9.445Q16.875 9 17.508 9Q18.141 9 18.563 9.445Q18.984 9.891 18.984 10.5Q18.984 11.109 18.563 11.555Q18.141 12 17.484 12ZM14.484 8.016Q13.875 8.016 13.43 7.57Q12.984 7.125 12.984 6.492Q12.984 5.859 13.43 5.438Q13.875 5.016 14.508 5.016Q15.141 5.016 15.563 5.438Q15.984 5.859 15.984 6.492Q15.984 7.125 15.563 7.57Q15.141 8.016 14.484 8.016ZM9.516 8.016Q8.859 8.016 8.438 7.57Q8.016 7.125 8.016 6.492Q8.016 5.859 8.438 5.438Q8.859 5.016 9.492 5.016Q10.125 5.016 10.57 5.438Q11.016 5.859 11.016 6.492Q11.016 7.125 10.57 7.57Q10.125 8.016 9.516 8.016ZM6.516 12Q5.859 12 5.438 11.555Q5.016 11.109 5.016 10.5Q5.016 9.891 5.438 9.445Q5.859 9 6.492 9Q7.125 9 7.57 9.445Q8.016 9.891 8.016 10.5Q8.016 11.109 7.57 11.555Q7.125 12 6.516 12ZM12 3Q9.563 3 7.5 4.219Q5.438 5.438 4.219 7.5Q3 9.563 3 12Q3 14.438 4.219 16.5Q5.438 18.563 7.5 19.781Q9.563 21 12 21Q12.609 21 13.055 20.555Q13.5 20.109 13.5 19.523Q13.5 18.938 13.125 18.492Q12.75 18.047 12.75 17.461Q12.75 16.875 13.172 16.43Q13.594 15.984 14.25 15.984L15.984 15.984Q17.344 15.984 18.492 15.328Q19.641 14.672 20.32 13.523Q21 12.375 21 11.016Q21 8.813 19.781 6.984Q18.563 5.156 16.5 4.078Q14.438 3 12 3Z",
  "palette-outline": "M12 21.984Q10.031 21.984 8.18 21.234Q6.328 20.484 4.922 19.078Q3.516 17.672 2.766 15.82Q2.016 13.969 2.016 12Q2.016 10.031 2.766 8.18Q3.516 6.328 4.922 4.922Q6.328 3.516 8.18 2.766Q10.031 2.016 12 2.016Q14.719 2.016 17.016 3.211Q19.313 4.406 20.648 6.469Q21.984 8.531 21.984 11.016Q21.984 12.609 21.188 13.992Q20.391 15.375 19.008 16.195Q17.625 17.016 15.984 17.016L14.203 17.016Q13.969 17.016 13.828 17.156Q13.688 17.297 13.688 17.484Q13.688 17.531 13.734 17.648Q13.781 17.766 13.781 17.813Q14.391 18.563 14.391 19.5Q14.484 20.531 13.781 21.258Q13.078 21.984 12 21.984ZM12 3.984Q9.844 3.984 7.992 5.063Q6.141 6.141 5.063 7.992Q3.984 9.844 3.984 12Q3.984 14.156 5.063 16.008Q6.141 17.859 7.992 18.938Q9.844 20.016 12 20.016Q12.234 20.016 12.375 19.875Q12.516 19.734 12.516 19.5Q12.516 19.406 12.422 19.219L12.422 19.078Q11.813 18.328 11.813 17.484Q11.813 16.453 12.539 15.727Q13.266 15 14.297 15L15.984 15Q17.672 15 18.844 13.828Q20.016 12.656 20.016 11.016Q20.016 9.094 18.938 7.477Q17.859 5.859 16.008 4.922Q14.156 3.984 12 3.984ZM6.516 9.984Q7.078 9.984 7.547 10.453Q8.016 10.922 8.016 11.508Q8.016 12.094 7.547 12.539Q7.078 12.984 6.492 12.984Q5.906 12.984 5.461 12.539Q5.016 12.094 5.016 11.508Q5.016 10.922 5.461 10.453Q5.906 9.984 6.516 9.984ZM9.516 6Q10.078 6 10.547 6.445Q11.016 6.891 11.016 7.5Q11.016 8.109 10.547 8.555Q10.078 9 9.492 9Q8.906 9 8.461 8.555Q8.016 8.109 8.016 7.5Q8.016 6.891 8.461 6.445Q8.906 6 9.516 6ZM14.484 6Q15.094 6 15.539 6.445Q15.984 6.891 15.984 7.5Q15.984 8.109 15.539 8.555Q15.094 9 14.508 9Q13.922 9 13.453 8.555Q12.984 8.109 12.984 7.5Q12.984 6.891 13.453 6.445Q13.922 6 14.484 6ZM17.484 9.984Q18.094 9.984 18.539 10.453Q18.984 10.922 18.984 11.508Q18.984 12.094 18.539 12.539Q18.094 12.984 17.508 12.984Q16.922 12.984 16.453 12.539Q15.984 12.094 15.984 11.508Q15.984 10.922 16.453 10.453Q16.922 9.984 17.484 9.984Z",
  "paperclip": "M16.5 6L16.5 17.484Q16.5 19.172 15.328 20.344Q14.156 21.516 12.492 21.516Q10.828 21.516 9.656 20.344Q8.484 19.172 8.484 17.484L8.484 5.016Q8.484 3.984 9.234 3.234Q9.984 2.484 11.016 2.484Q12.047 2.484 12.773 3.234Q13.5 3.984 13.5 5.016L13.5 15.516Q13.5 15.938 13.219 16.219Q12.938 16.5 12.516 16.5Q12.094 16.5 11.789 16.219Q11.484 15.938 11.484 15.516L11.484 6L9.984 6L9.984 15.516Q9.984 16.547 10.734 17.273Q11.484 18 12.516 18Q13.547 18 14.273 17.273Q15 16.547 15 15.516L15 5.016Q15 3.328 13.828 2.156Q12.656 0.984 10.992 0.984Q9.328 0.984 8.156 2.156Q6.984 3.328 6.984 5.016L6.984 17.484Q6.984 18.609 7.406 19.617Q7.828 20.625 8.602 21.398Q9.375 22.172 10.383 22.594Q11.391 23.016 12.516 23.016Q14.016 23.016 15.258 22.266Q16.5 21.516 17.25 20.25Q18 18.984 18 17.484L18 6L16.5 6Z",
  "pause": "M14.016 18.984L18 18.984L18 5.016L14.016 5.016L14.016 18.984ZM6 18.984L9.984 18.984L9.984 5.016L6 5.016L6 18.984Z",
  "pencil": "M20.719 7.031Q21 6.75 21 6.328Q21 5.906 20.719 5.625L18.375 3.281Q18.094 3 17.672 3Q17.25 3 16.969 3.281L15.141 5.109L18.891 8.859L20.719 7.031ZM3 17.25L3 21L6.75 21L17.813 9.938L14.063 6.188L3 17.25Z",
  "pencil-outline": "M14.063 9L15 9.938L5.906 18.984L5.016 18.984L5.016 18.094L14.063 9ZM17.672 3Q17.25 3 16.969 3.281L15.141 5.109L18.891 8.859L20.719 7.031Q21 6.75 21 6.328Q21 5.906 20.719 5.625L18.375 3.281Q18.094 3 17.672 3ZM14.063 6.188L3 17.25L3 21L6.75 21L17.813 9.938L14.063 6.188Z",
  "pencil-plus-outline": "M14.109 9L15 9.891L5.906 18.984L5.016 18.984L5.016 18.094L14.109 9ZM17.719 3Q17.297 3 17.016 3.281L15.188 5.109L18.891 8.906L20.719 6.984Q21 6.703 21 6.305Q21 5.906 20.719 5.578L18.422 3.281Q18.094 3 17.719 3ZM14.109 6.188L3 17.203L3 21L6.797 21L17.813 9.891L14.109 6.188ZM6.984 2.016L6.984 5.016L9.984 5.016L9.984 6.984L6.984 6.984L6.984 9.984L5.016 9.984L5.016 6.984L2.016 6.984L2.016 5.016L5.016 5.016L5.016 2.016L6.984 2.016Z",
  "phone": "M6.609 10.781Q7.688 12.891 9.398 14.602Q11.109 16.313 13.219 17.391L15.422 15.188Q15.844 14.766 16.453 14.953Q18.141 15.516 20.016 15.516Q20.438 15.516 20.719 15.797Q21 16.078 21 16.5L21 20.016Q21 20.438 20.719 20.719Q20.438 21 20.016 21Q16.641 21 13.5 19.711Q10.359 18.422 7.969 16.031Q5.578 13.641 4.289 10.5Q3 7.359 3 3.984Q3 3.563 3.281 3.281Q3.563 3 3.984 3L7.5 3Q7.922 3 8.203 3.281Q8.484 3.563 8.484 3.984Q8.484 5.859 9.047 7.547Q9.234 8.156 8.813 8.578L6.609 10.781Z",
  "pin": "M15.984 12L15.984 3.984L17.016 3.984L17.016 2.016L6.984 2.016L6.984 3.984L8.016 3.984L8.016 12L6 14.016L6 15.984L11.203 15.984L11.203 21.984L12.797 21.984L12.797 15.984L18 15.984L18 14.016L15.984 12Z",
  "pin-outline": "M15.984 12L15.984 3.984L17.016 3.984L17.016 2.016L6.984 2.016L6.984 3.984L8.016 3.984L8.016 12L6 14.016L6 15.984L11.203 15.984L11.203 21.984L12.797 21.984L12.797 15.984L18 15.984L18 14.016L15.984 12ZM8.813 14.016L9.984 12.797L9.984 3.984L14.016 3.984L14.016 12.797L15.188 14.016L8.813 14.016Z",
  "play": "M8.016 5.156L8.016 19.125L18.984 12.141L8.016 5.156Z",
  "plus": "M18.984 12.984L12.984 12.984L12.984 18.984L11.016 18.984L11.016 12.984L5.016 12.984L5.016 11.016L11.016 11.016L11.016 5.016L12.984 5.016L12.984 11.016L18.984 11.016L18.984 12.984Z",
  "presentation": "M2.016 3L9.984 3Q9.984 2.156 10.57 1.57Q11.156 0.984 12 0.984Q12.844 0.984 13.43 1.57Q14.016 2.156 14.016 3L21.984 3L21.984 5.016L21 5.016L21 15.984L15.234 15.984L17.016 21.984L15 21.984L13.266 15.984L10.734 15.984L9 21.984L6.984 21.984L8.766 15.984L3 15.984L3 5.016L2.016 5.016L2.016 3ZM5.016 5.016L5.016 14.016L18.984 14.016L18.984 5.016L5.016 5.016Z",
  "repeat": "M17.016 17.016L6.984 17.016L6.984 14.016L3 18L6.984 21.984L6.984 18.984L18.984 18.984L18.984 12.984L17.016 12.984L17.016 17.016ZM6.984 6.984L17.016 6.984L17.016 9.984L21 6L17.016 2.016L17.016 5.016L5.016 5.016L5.016 11.016L6.984 11.016L6.984 6.984Z",
  "restore": "M12.984 3Q10.547 3 8.484 4.219Q6.422 5.438 5.203 7.5Q3.984 9.563 3.984 12L0.984 12L4.875 15.891L4.969 16.031L9 12L6 12Q6 10.078 6.938 8.484Q7.875 6.891 9.492 5.953Q11.109 5.016 12.984 5.016Q14.391 5.016 15.68 5.531Q16.969 6.047 17.953 7.031Q18.938 8.016 19.477 9.305Q20.016 10.594 20.016 12Q20.016 13.922 19.055 15.516Q18.094 17.109 16.5 18.047Q14.906 18.984 12.984 18.984Q11.578 18.984 10.313 18.445Q9.047 17.906 8.063 16.922L6.656 18.375Q7.875 19.594 9.516 20.297Q11.156 21 12.984 21Q15.422 21 17.508 19.781Q19.594 18.563 20.789 16.5Q21.984 14.438 21.984 12Q21.984 9.563 20.789 7.5Q19.594 5.438 17.508 4.219Q15.422 3 12.984 3Z",
  "run": "M13.5 5.484Q14.297 5.484 14.906 4.898Q15.516 4.313 15.516 3.492Q15.516 2.672 14.93 2.086Q14.344 1.5 13.5 1.5Q12.656 1.5 12.07 2.086Q11.484 2.672 11.484 3.492Q11.484 4.313 12.07 4.898Q12.656 5.484 13.5 5.484ZM9.891 19.359L10.875 15L12.984 17.016L12.984 23.016L15 23.016L15 15.516L12.891 13.5L13.5 10.5Q14.484 11.672 15.938 12.328Q17.391 12.984 18.984 12.984L18.984 11.016Q17.578 11.016 16.453 10.336Q15.328 9.656 14.672 8.578L13.688 6.984Q13.031 6 12 6Q11.859 6 11.602 6.047Q11.344 6.094 11.203 6.094L6 8.297L6 12.984L8.016 12.984L8.016 9.563L9.797 8.859L8.203 17.016L3.281 15.984L2.906 18L9.891 19.359Z",
  "script": "M17.813 20.016Q17.484 20.906 16.734 21.445Q15.984 21.984 15 21.984L5.016 21.984Q3.703 21.984 2.859 21.141Q2.016 20.297 2.016 18.984L2.016 18L14.203 18Q14.484 18.891 15.258 19.453Q16.031 20.016 17.016 20.016L17.813 20.016ZM18.984 2.016L8.016 2.016Q6.703 2.016 5.859 2.859Q5.016 3.703 5.016 5.016L5.016 15.984L15.984 15.984L15.984 17.016Q15.984 17.438 16.266 17.719Q16.547 18 17.016 18L18 18L18 5.016Q18 4.547 18.281 4.266Q18.563 3.984 19.008 3.984Q19.453 3.984 19.734 4.266Q20.016 4.547 20.016 5.016L20.016 6L21.984 6L21.984 5.016Q21.984 3.703 21.141 2.859Q20.297 2.016 18.984 2.016Z",
  "search-web": "M15.516 14.016L20.484 18.984L18.984 20.484L14.016 15.516L14.016 14.719L13.734 14.438Q11.906 15.984 9.516 15.984Q7.734 15.984 6.234 15.117Q4.734 14.25 3.867 12.75Q3 11.25 3 9.492Q3 7.734 3.867 6.234Q4.734 4.734 6.234 3.867Q7.734 3 9.492 3Q11.25 3 12.75 3.867Q14.25 4.734 15.117 6.234Q15.984 7.734 15.984 9.516Q15.984 11.906 14.438 13.734L14.719 14.016L15.516 14.016ZM9.516 4.5L8.953 4.547Q8.391 5.766 8.063 6.984L10.922 6.984Q10.594 5.766 10.031 4.547Q9.891 4.5 9.516 4.5ZM13.828 6.984Q12.891 5.391 11.156 4.781Q11.672 5.906 11.953 6.984L13.828 6.984ZM5.156 6.984L7.078 6.984Q7.359 5.906 7.828 4.781Q6.094 5.391 5.156 6.984ZM4.5 9.516Q4.5 10.266 4.734 11.016L6.891 11.016L6.75 9.516L6.891 8.016L4.734 8.016Q4.5 8.719 4.5 9.516ZM14.25 11.016Q14.484 10.266 14.484 9.492Q14.484 8.719 14.25 8.016L12.141 8.016Q12.234 8.766 12.234 9.516Q12.234 10.266 12.141 11.016L14.25 11.016ZM7.875 8.016L7.734 9.516L7.875 11.016L11.109 11.016Q11.25 10.266 11.25 9.516Q11.25 8.766 11.109 8.016L7.875 8.016ZM9.516 14.484Q9.844 14.484 10.031 14.484Q10.594 13.266 10.922 12L8.063 12Q8.391 13.266 8.953 14.484L9.516 14.484ZM13.828 12L11.953 12Q11.672 13.125 11.156 14.203Q12.891 13.641 13.828 12ZM5.156 12Q6.094 13.641 7.828 14.203Q7.359 13.125 7.078 12L5.156 12Z",
  "security": "M12 12L18.984 12Q18.609 15.141 16.688 17.602Q14.766 20.063 12 20.906L12 12L5.016 12L5.016 6.281L12 3.188L12 12ZM12 0.984L3 5.016L3 11.016Q3 13.734 4.172 16.266Q5.344 18.797 7.406 20.578Q9.469 22.359 12 23.016Q14.531 22.359 16.594 20.578Q18.656 18.797 19.828 16.266Q21 13.734 21 11.016L21 5.016L12 0.984Z",
  "send": "M2.016 21L23.016 12L2.016 3L2.016 9.984L17.016 12L2.016 14.016L2.016 21Z",
  "server-network": "M12.984 18.984L14.016 18.984Q14.438 18.984 14.719 19.289Q15 19.594 15 20.016L21.984 20.016L21.984 21.984L15 21.984Q15 22.406 14.719 22.711Q14.438 23.016 14.016 23.016L9.984 23.016Q9.563 23.016 9.281 22.711Q9 22.406 9 21.984L2.016 21.984L2.016 20.016L9 20.016Q9 19.594 9.281 19.289Q9.563 18.984 9.984 18.984L11.016 18.984L11.016 17.016L3.984 17.016Q3.563 17.016 3.281 16.711Q3 16.406 3 15.984L3 12Q3 11.578 3.281 11.297Q3.563 11.016 3.984 11.016L20.016 11.016Q20.438 11.016 20.719 11.297Q21 11.578 21 12L21 15.984Q21 16.406 20.719 16.711Q20.438 17.016 20.016 17.016L12.984 17.016L12.984 18.984ZM3.984 3L20.016 3Q20.438 3 20.719 3.281Q21 3.563 21 3.984L21 8.016Q21 8.438 20.719 8.719Q20.438 9 20.016 9L3.984 9Q3.563 9 3.281 8.719Q3 8.438 3 8.016L3 3.984Q3 3.563 3.281 3.281Q3.563 3 3.984 3ZM9 6.984L9.984 6.984L9.984 5.016L9 5.016L9 6.984ZM9 15L9.984 15L9.984 12.984L9 12.984L9 15ZM5.016 5.016L5.016 6.984L6.984 6.984L6.984 5.016L5.016 5.016ZM5.016 12.984L5.016 15L6.984 15L6.984 12.984L5.016 12.984Z",
  "shape-outline": "M11.016 13.5L11.016 21.516L3 21.516L3 13.5L11.016 13.5ZM9 15.516L5.016 15.516L5.016 19.5L9 19.5L9 15.516ZM12 2.016L17.484 11.016L6.516 11.016L12 2.016ZM12 5.859L10.078 9L13.922 9L12 5.859ZM17.484 12.984Q19.359 12.984 20.672 14.297Q21.984 15.609 21.984 17.484Q21.984 19.359 20.672 20.672Q19.359 21.984 17.484 21.984Q15.609 21.984 14.297 20.672Q12.984 19.359 12.984 17.484Q12.984 15.609 14.297 14.297Q15.609 12.984 17.484 12.984ZM17.484 15Q16.453 15 15.727 15.727Q15 16.453 15 17.484Q15 18.516 15.727 19.266Q16.453 20.016 17.484 20.016Q18.516 20.016 19.266 19.266Q20.016 18.516 20.016 17.484Q20.016 16.453 19.266 15.727Q18.516 15 17.484 15Z",
  "shield": "M12 0.984L3 5.016L3 11.016Q3 13.734 4.172 16.266Q5.344 18.797 7.406 20.578Q9.469 22.359 12 23.016Q14.531 22.359 16.594 20.578Q18.656 18.797 19.828 16.266Q21 13.734 21 11.016L21 5.016L12 0.984Z",
  "shield-check-outline": "M21 11.016Q21 13.734 19.828 16.266Q18.656 18.797 16.594 20.578Q14.531 22.359 12 23.016Q9.469 22.359 7.406 20.578Q5.344 18.797 4.172 16.266Q3 13.734 3 11.016L3 5.016L12 0.984L21 5.016L21 11.016ZM12 21Q13.828 20.484 15.445 18.984Q17.063 17.484 18.023 15.422Q18.984 13.359 18.984 11.203L18.984 6.281L12 3.188L5.016 6.281L5.016 11.203Q5.016 13.359 5.977 15.422Q6.938 17.484 8.555 18.984Q10.172 20.484 12 21ZM9.984 17.016L6 12.984L7.406 11.578L9.984 14.156L16.594 7.594L18 9L9.984 17.016Z",
  "shield-lock-outline": "M21 11.016Q21 13.734 19.828 16.266Q18.656 18.797 16.594 20.578Q14.531 22.359 12 23.016Q9.469 22.359 7.406 20.578Q5.344 18.797 4.172 16.266Q3 13.734 3 11.016L3 5.016L12 0.984L21 5.016L21 11.016ZM12 21Q13.828 20.484 15.445 18.984Q17.063 17.484 18.023 15.422Q18.984 13.359 18.984 11.203L18.984 6.281L12 3.188L5.016 6.281L5.016 11.203Q5.016 13.359 5.977 15.422Q6.938 17.484 8.555 18.984Q10.172 20.484 12 21ZM14.813 11.016L14.813 9.516Q14.813 8.484 13.945 7.734Q13.078 6.984 12 6.984Q10.922 6.984 10.055 7.734Q9.188 8.484 9.188 9.516L9.188 11.016Q8.766 11.016 8.391 11.391Q8.016 11.766 8.016 12.188L8.016 15.703Q8.016 16.219 8.367 16.617Q8.719 17.016 9.188 17.016L14.719 17.016Q15.234 17.016 15.609 16.641Q15.984 16.266 15.984 15.797L15.984 12.281Q15.984 11.766 15.633 11.391Q15.281 11.016 14.813 11.016ZM13.5 11.016L10.5 11.016L10.5 9.516Q10.5 8.906 10.945 8.555Q11.391 8.203 12 8.203Q12.609 8.203 13.055 8.555Q13.5 8.906 13.5 9.516L13.5 11.016Z",
  "silverware-fork-knife": "M11.016 9L9 9L9 2.016L6.984 2.016L6.984 9L5.016 9L5.016 2.016L3 2.016L3 9Q3 10.594 4.078 11.742Q5.156 12.891 6.75 12.984L6.75 21.984L9.234 21.984L9.234 12.984Q10.828 12.891 11.906 11.742Q12.984 10.594 12.984 9L12.984 2.016L11.016 2.016L11.016 9ZM15.984 6L15.984 14.016L18.516 14.016L18.516 21.984L21 21.984L21 2.016Q19.688 2.016 18.469 2.625Q17.391 3.234 16.688 4.172Q15.984 5.109 15.984 6Z",
  "sprout": "M2.016 21.984L2.016 20.016L3.469 19.5Q5.344 18.891 7.172 18.516Q9.797 18 12 18Q14.203 18 16.828 18.516Q18.656 18.891 20.531 19.5L21.984 20.016L21.984 21.984L2.016 21.984ZM11.297 9.094Q10.875 7.781 9.656 6.984Q8.672 6.375 7.219 6.141Q6.141 5.953 4.969 6L3.984 6.094L4.078 6.891Q4.172 7.875 4.453 8.766Q4.781 10.031 5.344 10.875Q6.094 12 7.078 12.469Q8.297 13.031 9.891 12.703Q9.656 10.875 8.813 9.75Q8.391 9.188 8.016 9L8.016 9Q8.953 9 9.656 9.516Q10.219 9.938 10.547 10.688Q10.781 11.25 10.922 11.859L11.016 12.422L11.016 17.016L12.984 17.016L12.984 12.797L13.031 12.188Q13.125 11.391 13.359 10.734Q13.688 9.75 14.25 9.094Q14.953 8.25 15.984 7.922L15.469 8.766Q14.906 9.797 14.531 10.734Q14.016 12 14.016 12.891Q15.938 13.078 17.438 12.234Q18.656 11.531 19.5 10.078Q20.156 8.906 20.531 7.313Q20.813 6.188 20.953 5.016L21 3.984L20.063 3.938Q18.938 3.938 17.813 4.031Q16.266 4.219 15.047 4.688Q13.547 5.25 12.609 6.234Q11.531 7.406 11.297 9.094Z",
  "sprout-outline": "M23.016 4.078L23.016 2.297L21.047 2.063Q20.25 2.016 19.5 2.016Q16.453 2.016 14.227 2.859Q12 3.703 10.688 5.297Q8.578 3.984 5.484 3.984Q4.875 3.984 4.266 4.031L3.797 4.078L1.922 4.406L2.016 6.094Q2.063 7.922 2.672 9.703Q3.375 11.906 4.734 13.219Q6.422 14.813 8.813 14.813L9 14.813L9 18.188Q6.609 18.516 4.078 19.266Q2.813 19.688 2.016 20.016L2.016 21.984L21.984 21.984L21.984 20.016L21.047 19.641Q19.781 19.219 18.516 18.891Q16.688 18.422 15 18.188L15 15Q17.906 14.953 19.875 12.938Q21.469 11.297 22.313 8.531Q23.016 6.328 23.016 4.078ZM12 18Q11.484 18 11.016 18L11.016 12.422L10.922 11.859Q10.781 11.25 10.547 10.688Q10.219 9.938 9.656 9.516Q8.953 9 8.016 9L8.25 9.188Q8.531 9.422 8.813 9.75Q9.188 10.266 9.422 10.875Q9.75 11.719 9.891 12.703Q9.516 12.797 8.813 12.797Q7.219 12.797 6.094 11.766Q5.203 10.922 4.688 9.469Q4.266 8.391 4.125 7.125L3.984 6.094L4.406 6.047Q4.922 6 5.484 6Q7.453 6 8.813 6.516Q10.781 7.313 11.391 9.094Q11.719 6.141 14.719 4.875Q16.688 3.984 19.5 3.984Q20.391 3.984 21 4.078L20.953 5.016Q20.859 6.188 20.578 7.266Q20.25 8.766 19.641 9.938Q18.891 11.391 17.766 12.141Q16.453 13.078 14.719 13.078L14.016 13.078Q14.016 11.859 15 9.844Q15.516 8.859 15.984 8.109L15.984 8.109Q14.109 8.719 13.359 10.922Q12.984 12.047 12.984 12.984L12.984 18L12 18Z",
  "square": "M3 3L3 21L21 21L21 3L3 3Z",
  "square-outline": "M3 3L21 3L21 21L3 21L3 3ZM5.016 5.016L5.016 18.984L18.984 18.984L18.984 5.016L5.016 5.016Z",
  "star": "M12 17.25L18.188 21L16.547 13.969L21.984 9.234L14.813 8.625L12 2.016L9.188 8.625L2.016 9.234L7.453 13.969L5.813 21L12 17.25Z",
  "star-outline": "M12 15.375L8.25 17.672L9.234 13.359L5.906 10.5L10.313 10.125L12 6.094L13.688 10.125L18.094 10.5L14.766 13.359L15.75 17.672L12 15.375ZM21.984 9.234L14.813 8.625L12 2.016L9.188 8.625L2.016 9.234L7.453 13.969L5.813 21L12 17.25L18.188 21L16.547 13.969L21.984 9.234Z",
  "table": "M5.016 3.984L18.984 3.984Q19.828 3.984 20.414 4.57Q21 5.156 21 6L21 18Q21 18.844 20.414 19.43Q19.828 20.016 18.984 20.016L5.016 20.016Q4.172 20.016 3.586 19.43Q3 18.844 3 18L3 6Q3 5.156 3.586 4.57Q4.172 3.984 5.016 3.984ZM5.016 8.016L5.016 12L11.016 12L11.016 8.016L5.016 8.016ZM12.984 8.016L12.984 12L18.984 12L18.984 8.016L12.984 8.016ZM5.016 14.016L5.016 18L11.016 18L11.016 14.016L5.016 14.016ZM12.984 14.016L12.984 18L18.984 18L18.984 14.016L12.984 14.016Z",
  "table-column-plus-after": "M11.016 2.016Q11.813 2.016 12.398 2.602Q12.984 3.188 12.984 3.984L12.984 20.016Q12.984 20.813 12.398 21.398Q11.813 21.984 11.016 21.984L2.016 21.984L2.016 2.016L11.016 2.016ZM3.984 9.984L3.984 14.016L11.016 14.016L11.016 9.984L3.984 9.984ZM3.984 15.984L3.984 20.016L11.016 20.016L11.016 15.984L3.984 15.984ZM3.984 3.984L3.984 8.016L11.016 8.016L11.016 3.984L3.984 3.984ZM15 11.016L18 11.016L18 8.016L20.016 8.016L20.016 11.016L23.016 11.016L23.016 12.984L20.016 12.984L20.016 15.984L18 15.984L18 12.984L15 12.984L15 11.016Z",
  "table-row-plus-after": "M21.984 9.984Q21.984 10.828 21.398 11.414Q20.813 12 20.016 12L3.984 12Q3.188 12 2.602 11.414Q2.016 10.828 2.016 9.984L2.016 3L3.984 3L3.984 5.016L8.016 5.016L8.016 3L9.984 3L9.984 5.016L14.016 5.016L14.016 3L15.984 3L15.984 5.016L20.016 5.016L20.016 3L21.984 3L21.984 9.984ZM3.984 9.984L8.016 9.984L8.016 6.984L3.984 6.984L3.984 9.984ZM9.984 9.984L14.016 9.984L14.016 6.984L9.984 6.984L9.984 9.984ZM20.016 9.984L20.016 6.984L15.984 6.984L15.984 9.984L20.016 9.984ZM11.016 14.016L12.984 14.016L12.984 17.016L15.984 17.016L15.984 18.984L12.984 18.984L12.984 21.984L11.016 21.984L11.016 18.984L8.016 18.984L8.016 17.016L11.016 17.016L11.016 14.016Z",
  "tablet": "M18.984 18L5.016 18L5.016 6L18.984 6L18.984 18ZM21 3.984L3 3.984Q2.156 3.984 1.57 4.57Q0.984 5.156 0.984 6L0.984 18Q0.984 18.844 1.57 19.43Q2.156 20.016 3 20.016L21 20.016Q21.844 20.016 22.43 19.43Q23.016 18.844 23.016 18L23.016 6Q23.016 5.156 22.43 4.57Q21.844 3.984 21 3.984Z",
  "tag": "M5.484 6.984Q4.875 6.984 4.43 6.563Q3.984 6.141 3.984 5.508Q3.984 4.875 4.43 4.43Q4.875 3.984 5.508 3.984Q6.141 3.984 6.563 4.43Q6.984 4.875 6.984 5.508Q6.984 6.141 6.563 6.563Q6.141 6.984 5.484 6.984ZM21.422 11.578L12.422 2.578Q11.813 2.016 11.016 2.016L3.984 2.016Q3.188 2.016 2.602 2.602Q2.016 3.188 2.016 3.984L2.016 11.016Q2.016 11.859 2.578 12.422L11.578 21.422Q12.188 21.984 13.008 21.984Q13.828 21.984 14.391 21.422L21.422 14.391Q21.984 13.828 21.984 13.008Q21.984 12.188 21.422 11.578Z",
  "tag-multiple-outline": "M6.516 9.984Q7.078 9.984 7.547 9.539Q8.016 9.094 8.016 8.508Q8.016 7.922 7.547 7.453Q7.078 6.984 6.492 6.984Q5.906 6.984 5.461 7.453Q5.016 7.922 5.016 8.508Q5.016 9.094 5.461 9.539Q5.906 9.984 6.516 9.984ZM9 6L15.984 12.984L11.016 18L3.984 11.016L3.984 6L9 6ZM9 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 11.016Q2.016 11.953 2.578 12.422L9.609 19.406Q10.031 20.016 10.992 20.016Q11.953 20.016 12.422 19.406L17.391 14.391Q18 13.781 18 12.984Q18 12.047 17.391 11.578L10.406 4.594Q9.938 3.984 9 3.984ZM13.5 5.719L14.484 4.688L21.422 11.578Q21.984 12.188 21.984 12.984Q21.984 13.406 21.844 13.805Q21.703 14.203 21.422 14.391L15.984 19.781L15 18.797L20.719 12.984L13.5 5.719Z",
  "tag-outline": "M21.422 11.578L12.422 2.578Q11.813 2.016 11.016 2.016L3.984 2.016Q3.188 2.016 2.602 2.602Q2.016 3.188 2.016 3.984L2.016 11.016Q2.016 11.813 2.578 12.422L11.578 21.422Q12.188 21.984 13.008 21.984Q13.828 21.984 14.391 21.422L21.422 14.391Q21.984 13.828 21.984 13.008Q21.984 12.188 21.422 11.578ZM12.984 20.016L3.984 11.016L3.984 3.984L11.016 3.984L20.016 12.984L12.984 20.016ZM6.516 5.016Q7.125 5.016 7.57 5.438Q8.016 5.859 8.016 6.492Q8.016 7.125 7.57 7.57Q7.125 8.016 6.492 8.016Q5.859 8.016 5.438 7.57Q5.016 7.125 5.016 6.492Q5.016 5.859 5.438 5.438Q5.859 5.016 6.516 5.016Z",
  "target": "M11.016 2.016L11.016 4.078Q8.297 4.406 6.352 6.352Q4.406 8.297 4.078 11.016L2.016 11.016L2.016 12.984L4.078 12.984Q4.406 15.703 6.352 17.648Q8.297 19.594 11.016 19.922L11.016 21.984L12.984 21.984L12.984 19.922Q15.703 19.594 17.648 17.648Q19.594 15.703 19.922 12.984L21.984 12.984L21.984 11.016L19.922 11.016Q19.594 8.297 17.648 6.352Q15.703 4.406 12.984 4.078L12.984 2.016L11.016 2.016ZM11.016 6.094L11.016 8.016L12.984 8.016L12.984 6.094Q14.859 6.375 16.242 7.758Q17.625 9.141 17.906 11.016L15.984 11.016L15.984 12.984L17.906 12.984Q17.625 14.859 16.242 16.242Q14.859 17.625 12.984 17.906L12.984 15.984L11.016 15.984L11.016 17.906Q9.141 17.625 7.758 16.242Q6.375 14.859 6.094 12.984L8.016 12.984L8.016 11.016L6.094 11.016Q6.375 9.141 7.758 7.758Q9.141 6.375 11.016 6.094ZM12 11.016Q11.578 11.016 11.297 11.297Q11.016 11.578 11.016 12Q11.016 12.422 11.297 12.703Q11.578 12.984 12 12.984Q12.422 12.984 12.703 12.703Q12.984 12.422 12.984 12Q12.984 11.578 12.703 11.297Q12.422 11.016 12 11.016Z",
  "text": "M21 6L21 8.016L3 8.016L3 6L21 6ZM3 18L12 18L12 15.984L3 15.984L3 18ZM3 12.984L21 12.984L21 11.016L3 11.016L3 12.984Z",
  "text-box-outline": "M5.016 3Q4.172 3 3.586 3.586Q3 4.172 3 5.016L3 18.984Q3 19.828 3.586 20.414Q4.172 21 5.016 21L18.984 21Q19.828 21 20.414 20.414Q21 19.828 21 18.984L21 5.016Q21 4.172 20.414 3.586Q19.828 3 18.984 3L5.016 3ZM5.016 5.016L18.984 5.016L18.984 18.984L5.016 18.984L5.016 5.016ZM6.984 6.984L6.984 9L17.016 9L17.016 6.984L6.984 6.984ZM6.984 11.016L6.984 12.984L17.016 12.984L17.016 11.016L6.984 11.016ZM6.984 15L6.984 17.016L14.016 17.016L14.016 15L6.984 15Z",
  "text-box-search-outline": "M15.516 12Q17.391 12 18.703 13.313Q20.016 14.625 20.016 16.5Q20.016 17.813 19.313 18.891L22.406 21.984L21 23.391L17.859 20.297Q16.781 21 15.516 21Q13.641 21 12.328 19.688Q11.016 18.375 11.016 16.5Q11.016 14.625 12.328 13.313Q13.641 12 15.516 12ZM15.516 14.016Q14.484 14.016 13.734 14.742Q12.984 15.469 12.984 16.5Q12.984 17.531 13.734 18.258Q14.484 18.984 15.516 18.984Q16.547 18.984 17.273 18.258Q18 17.531 18 16.5Q18 15.469 17.273 14.742Q16.547 14.016 15.516 14.016ZM5.016 3L18.984 3Q19.828 3 20.414 3.586Q21 4.172 21 5.016L21 13.031Q20.25 11.813 18.984 11.016L18.984 5.016L5.016 5.016L5.016 18.984L9.516 18.984Q9.938 20.109 10.828 21L5.016 21Q4.172 21 3.586 20.414Q3 19.828 3 18.984L3 5.016Q3 4.172 3.586 3.586Q4.172 3 5.016 3ZM6.984 6.984L17.016 6.984L17.016 9L6.984 9L6.984 6.984ZM6.984 11.016L12.047 11.016Q10.828 11.766 9.984 12.984L6.984 12.984L6.984 11.016ZM6.984 15L9.188 15Q9 15.75 9 16.5L9 17.016L6.984 17.016L6.984 15Z",
  "text-short": "M3.984 9L20.016 9L20.016 11.016L3.984 11.016L3.984 9ZM3.984 12.984L14.016 12.984L14.016 15L3.984 15L3.984 12.984Z",
  "ticket": "M15.563 16.781L12 14.484L8.438 16.781L9.516 12.703L6.188 9.984L10.453 9.75L12 5.813L13.547 9.75L17.813 9.984L14.484 12.703L15.563 16.781ZM20.016 12Q20.016 11.156 20.602 10.57Q21.188 9.984 21.984 9.984L21.984 6Q21.984 5.156 21.398 4.57Q20.813 3.984 20.016 3.984L3.984 3.984Q3.188 3.984 2.602 4.57Q2.016 5.156 2.016 6L2.016 9.984Q2.813 9.984 3.398 10.57Q3.984 11.156 3.984 12Q3.984 12.844 3.398 13.43Q2.813 14.016 2.016 14.016L2.016 18Q2.016 18.844 2.602 19.43Q3.188 20.016 3.984 20.016L20.016 20.016Q20.813 20.016 21.398 19.43Q21.984 18.844 21.984 18L21.984 14.016Q21.188 14.016 20.602 13.43Q20.016 12.844 20.016 12Z",
  "tooltip": "M3.984 2.016L20.016 2.016Q20.813 2.016 21.398 2.602Q21.984 3.188 21.984 3.984L21.984 15.984Q21.984 16.828 21.398 17.414Q20.813 18 20.016 18L15.984 18L12 21.984L8.016 18L3.984 18Q3.188 18 2.602 17.414Q2.016 16.828 2.016 15.984L2.016 3.984Q2.016 3.188 2.602 2.602Q3.188 2.016 3.984 2.016Z",
  "trash-can-outline": "M9 3L9 3.984L3.984 3.984L3.984 6L5.016 6L5.016 18.984Q5.016 19.828 5.602 20.414Q6.188 21 6.984 21L17.016 21Q17.813 21 18.398 20.414Q18.984 19.828 18.984 18.984L18.984 6L20.016 6L20.016 3.984L15 3.984L15 3L9 3ZM6.984 6L17.016 6L17.016 18.984L6.984 18.984L6.984 6ZM9 8.016L9 17.016L11.016 17.016L11.016 8.016L9 8.016ZM12.984 8.016L12.984 17.016L15 17.016L15 8.016L12.984 8.016Z",
  "trophy-outline": "M18 2.016Q17.297 2.016 16.641 2.648Q15.984 3.281 15.984 3.984L8.016 3.984Q8.016 3.281 7.359 2.648Q6.703 2.016 6 2.016L2.016 2.016L2.016 11.016Q2.016 11.766 2.625 12.375Q3.234 12.984 3.984 12.984L6.188 12.984Q6.516 14.672 7.594 15.656Q8.813 16.781 11.016 17.016L11.016 19.078Q9.984 19.219 9.281 19.734Q8.719 20.109 8.391 20.719Q8.156 21.141 8.063 21.609L8.016 21.984L15.984 21.984L15.938 21.609Q15.844 21.141 15.609 20.719Q15.281 20.109 14.719 19.734Q14.016 19.219 12.984 19.078L12.984 17.016Q15.188 16.781 16.406 15.656Q17.484 14.672 17.813 12.984L20.016 12.984Q20.766 12.984 21.375 12.375Q21.984 11.766 21.984 11.016L21.984 2.016L18 2.016ZM6 11.016L3.984 11.016L3.984 3.984L6 3.984L6 11.016ZM15.984 11.484Q15.984 13.172 15.281 13.969Q14.344 15 12 15Q9.656 15 8.719 13.969Q8.016 13.172 8.016 11.484L8.016 6L15.984 6L15.984 11.484ZM20.016 11.016L18 11.016L18 3.984L20.016 3.984L20.016 11.016Z",
  "tune-variant": "M8.016 12.984Q6.609 12.984 5.555 13.828Q4.5 14.672 4.125 15.984L2.016 15.984L2.016 18L4.125 18Q4.5 19.313 5.555 20.156Q6.609 21 7.992 21Q9.375 21 10.453 20.156Q11.531 19.313 11.859 18L21.984 18L21.984 15.984L11.859 15.984Q11.531 14.672 10.453 13.828Q9.375 12.984 8.016 12.984ZM8.016 18.984Q7.172 18.984 6.586 18.398Q6 17.813 6 16.992Q6 16.172 6.586 15.586Q7.172 15 7.992 15Q8.813 15 9.398 15.586Q9.984 16.172 9.984 16.992Q9.984 17.813 9.398 18.398Q8.813 18.984 8.016 18.984ZM19.875 6Q19.5 4.688 18.445 3.844Q17.391 3 16.008 3Q14.625 3 13.547 3.844Q12.469 4.688 12.141 6L2.016 6L2.016 8.016L12.141 8.016Q12.469 9.328 13.547 10.172Q14.625 11.016 16.008 11.016Q17.391 11.016 18.445 10.172Q19.5 9.328 19.875 8.016L21.984 8.016L21.984 6L19.875 6ZM15.984 9Q15.188 9 14.602 8.414Q14.016 7.828 14.016 7.008Q14.016 6.188 14.602 5.602Q15.188 5.016 16.008 5.016Q16.828 5.016 17.414 5.602Q18 6.188 18 7.008Q18 7.828 17.414 8.414Q16.828 9 15.984 9Z",
  "video": "M17.016 10.5L17.016 6.984Q17.016 6.563 16.711 6.281Q16.406 6 15.984 6L3.984 6Q3.563 6 3.281 6.281Q3 6.563 3 6.984L3 17.016Q3 17.438 3.281 17.719Q3.563 18 3.984 18L15.984 18Q16.406 18 16.711 17.719Q17.016 17.438 17.016 17.016L17.016 13.5L21 17.484L21 6.516L17.016 10.5Z",
  "video-outline": "M15 8.016L15 15.984L5.016 15.984L5.016 8.016L15 8.016ZM15.984 6L3.984 6Q3.563 6 3.281 6.281Q3 6.563 3 6.984L3 17.016Q3 17.438 3.281 17.719Q3.563 18 3.984 18L15.984 18Q16.406 18 16.711 17.719Q17.016 17.438 17.016 17.016L17.016 13.5L21 17.484L21 6.516L17.016 10.5L17.016 6.984Q17.016 6.563 16.711 6.281Q16.406 6 15.984 6Z",
  "view-carousel-outline": "M2.016 6L6 6L6 17.016L2.016 17.016L2.016 6ZM6.984 18.984L17.016 18.984L17.016 3.984L6.984 3.984L6.984 18.984ZM9 6L15 6L15 17.016L9 17.016L9 6ZM18 6L21.984 6L21.984 17.016L18 17.016L18 6Z",
  "view-dashboard-outline": "M18.984 5.016L18.984 6.984L15 6.984L15 5.016L18.984 5.016ZM9 5.016L9 11.016L5.016 11.016L5.016 5.016L9 5.016ZM18.984 12.984L18.984 18.984L15 18.984L15 12.984L18.984 12.984ZM9 17.016L9 18.984L5.016 18.984L5.016 17.016L9 17.016ZM21 3L12.984 3L12.984 9L21 9L21 3ZM11.016 3L3 3L3 12.984L11.016 12.984L11.016 3ZM21 11.016L12.984 11.016L12.984 21L21 21L21 11.016ZM11.016 15L3 15L3 21L11.016 21L11.016 15Z",
  "view-dashboard-variant-outline": "M2.016 5.016L2.016 18.984L21.984 18.984L21.984 5.016L2.016 5.016ZM20.016 12L15.984 12L15.984 6.984L20.016 6.984L20.016 12ZM14.016 9.984L9.984 9.984L9.984 6.984L14.016 6.984L14.016 9.984ZM9.984 12L14.016 12L14.016 17.016L9.984 17.016L9.984 12ZM3.984 6.984L8.016 6.984L8.016 17.016L3.984 17.016L3.984 6.984ZM15.984 17.016L15.984 14.016L20.016 14.016L20.016 17.016L15.984 17.016Z",
  "view-grid-outline": "M3 11.016L11.016 11.016L11.016 3L3 3L3 11.016ZM5.016 5.016L9 5.016L9 9L5.016 9L5.016 5.016ZM12.984 21L21 21L21 12.984L12.984 12.984L12.984 21ZM15 15L18.984 15L18.984 18.984L15 18.984L15 15ZM3 21L11.016 21L11.016 12.984L3 12.984L3 21ZM5.016 15L9 15L9 18.984L5.016 18.984L5.016 15ZM12.984 3L12.984 11.016L21 11.016L21 3L12.984 3ZM18.984 9L15 9L15 5.016L18.984 5.016L18.984 9Z",
  "weather-night": "M17.766 4.078L15.234 6.047L16.125 9.094L13.5 7.266L10.875 9.094L11.766 6.047L9.234 4.078L12.422 3.984L13.5 0.984L14.578 3.984L17.766 4.078ZM21.234 11.016L19.594 12.234L20.203 14.25L18.516 13.078L16.781 14.25L17.391 12.234L15.75 11.016L17.813 10.969L18.516 9L19.172 10.969L21.234 11.016ZM18.984 15.938Q19.359 15.891 19.758 16.219Q20.156 16.547 20.273 16.992Q20.391 17.438 20.156 17.813Q19.641 18.563 19.078 19.078Q17.156 21 14.578 21.68Q12 22.359 9.422 21.68Q6.844 21 4.922 19.078Q3 17.156 2.344 14.578Q1.688 12 2.344 9.422Q3 6.844 4.922 4.922Q5.531 4.313 6.188 3.844Q6.563 3.609 7.031 3.75Q7.5 3.891 7.805 4.266Q8.109 4.641 8.063 5.063Q7.875 7.219 8.602 9.328Q9.328 11.438 10.945 13.055Q12.563 14.672 14.672 15.422Q16.781 16.172 18.984 15.938ZM17.344 17.953Q15.188 17.859 13.148 16.969Q11.109 16.078 9.516 14.484Q7.922 12.891 7.031 10.875Q6.141 8.859 6.047 6.703Q4.641 8.25 4.195 10.242Q3.75 12.234 4.313 14.203Q4.875 16.172 6.352 17.648Q7.828 19.125 9.797 19.688Q11.766 20.25 13.781 19.805Q15.797 19.359 17.344 17.953Z",
  "web": "M16.359 14.016Q16.5 12.844 16.5 12Q16.5 11.156 16.359 9.984L19.734 9.984Q20.016 11.063 20.016 12Q20.016 12.938 19.734 14.016L16.359 14.016ZM14.578 19.547Q15.469 17.906 15.984 15.984L18.938 15.984Q18.188 17.25 17.086 18.164Q15.984 19.078 14.578 19.547ZM14.344 14.016L9.656 14.016Q9.516 12.938 9.516 12Q9.516 11.063 9.656 9.984L14.344 9.984Q14.484 11.156 14.484 12Q14.484 12.844 14.344 14.016ZM12 19.969Q10.688 18.047 10.078 15.984L13.922 15.984Q13.313 18.047 12 19.969ZM8.016 8.016L5.063 8.016Q5.813 6.75 6.914 5.836Q8.016 4.922 9.422 4.453Q8.578 6 8.016 8.016ZM5.063 15.984L8.016 15.984Q8.578 18 9.422 19.547Q8.016 19.078 6.914 18.164Q5.813 17.25 5.063 15.984ZM4.266 14.016Q3.984 12.938 3.984 12Q3.984 11.063 4.266 9.984L7.641 9.984Q7.5 11.156 7.5 12Q7.5 12.844 7.641 14.016L4.266 14.016ZM12 4.031Q13.313 5.953 13.922 8.016L10.078 8.016Q10.688 5.953 12 4.031ZM18.938 8.016L15.984 8.016Q15.469 6.094 14.578 4.453Q15.984 4.922 17.086 5.836Q18.188 6.75 18.938 8.016ZM12 2.016Q9.281 2.016 6.984 3.352Q4.688 4.688 3.352 6.984Q2.016 9.281 2.016 12Q2.016 13.969 2.766 15.82Q3.516 17.672 4.922 19.078Q6.328 20.484 8.18 21.234Q10.031 21.984 12 21.984Q13.969 21.984 15.82 21.234Q17.672 20.484 19.078 19.078Q20.484 17.672 21.234 15.82Q21.984 13.969 21.984 12Q21.984 10.031 21.234 8.18Q20.484 6.328 19.078 4.922Q17.672 3.516 15.82 2.766Q13.969 2.016 12 2.016Z",
  "white-balance-sunny": "M3.563 19.078L4.969 20.484L6.75 18.703L5.344 17.297L3.563 19.078ZM12 6Q10.359 6 8.977 6.797Q7.594 7.594 6.797 8.977Q6 10.359 6 12Q6 13.641 6.797 15.023Q7.594 16.406 8.977 17.203Q10.359 18 12 18Q13.641 18 15.023 17.203Q16.406 16.406 17.203 15.023Q18 13.641 18 12Q18 10.359 17.203 8.977Q16.406 7.594 15.023 6.797Q13.641 6 12 6ZM20.016 12.984L23.016 12.984L23.016 11.016L20.016 11.016L20.016 12.984ZM17.25 18.703L19.031 20.484L20.438 19.078L18.656 17.297L17.25 18.703ZM20.438 5.016L19.031 3.609L17.25 5.391L18.656 6.797L20.438 5.016ZM12.984 0.984L11.016 0.984L11.016 3.984L12.984 3.984L12.984 0.984ZM6.75 5.391L4.969 3.609L3.563 5.016L5.344 6.797L6.75 5.391ZM0.984 12.984L3.984 12.984L3.984 11.016L0.984 11.016L0.984 12.984ZM12.984 20.016L11.016 20.016L11.016 23.016L12.984 23.016L12.984 20.016Z"
};
var DS_ICON_ALIASES = {
  "aperture": "camera-iris",
  "bold": "format-bold",
  "check-check": "check-all",
  "code": "code-tags",
  "globe": "web",
  "heading": "format-header-2",
  "highlighter": "marker",
  "italic": "format-italic",
  "list": "format-list-bulleted",
  "list-checks": "format-list-checks",
  "list-ordered": "format-list-numbered",
  "log-out": "logout",
  "map-pin": "map-marker-outline",
  "message-circle": "message-outline",
  "mic": "microphone-outline",
  "more-horizontal": "dots-horizontal",
  "mountain": "image-filter-hdr",
  "plane": "airplane",
  "quote": "format-quote-close",
  "search": "magnify",
  "smile": "emoticon-happy-outline",
  "strikethrough": "format-strikethrough",
  "user": "account-outline",
  "user-plus": "account-plus-outline",
  "users": "account-group-outline",
  "utensils": "silverware-fork-knife"
};

// src/icons/Icon.tsx
import { jsx as jsx13, jsxs as jsxs5 } from "react/jsx-runtime";
var iconNames = [
  ...Object.keys(DS_ICONS),
  ...Object.keys(DS_ICON_ALIASES)
].sort();
var spinAnimation = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
var StyledSvg = styled21.svg`
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;

  ${({ $rotate }) => $rotate && css8`
      transform: rotate(${$rotate}deg);
    `}

  ${({ $spin }) => $spin && css8`
      animation: ${spinAnimation} 2s linear infinite;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;
var resolvePath = (rawName, filled, icons, aliases) => {
  const name = rawName.replace(/^mdi-/, "");
  const lookup = (key) => icons[key] ?? DS_ICONS[key];
  let resolved = aliases[name] ?? (lookup(name) ? name : DS_ICON_ALIASES[name] ?? name);
  if (filled && resolved.endsWith("-outline") && lookup(resolved.slice(0, -"-outline".length))) {
    resolved = resolved.slice(0, -"-outline".length);
  }
  return lookup(resolved);
};
var Icon5 = ({
  name,
  size = 20,
  color,
  spin: spin3,
  rotate,
  filled = false,
  title,
  iconSet: _iconSet,
  style,
  children: _children,
  as: _as,
  ...rest
}) => {
  const { icons, iconAliases } = useUI3();
  const d = resolvePath(name, filled, icons, iconAliases);
  const dimension = typeof size === "number" ? `${size}px` : size;
  return /* @__PURE__ */ jsxs5(
    StyledSvg,
    {
      viewBox: "0 0 24 24",
      width: dimension,
      height: dimension,
      fill: "currentColor",
      focusable: "false",
      role: title ? "img" : void 0,
      "aria-hidden": title ? void 0 : true,
      "aria-label": title,
      "data-icon": name,
      "data-missing-icon": d ? void 0 : true,
      $spin: spin3,
      $rotate: rotate,
      style: color ? { color, ...style } : style,
      ...rest,
      children: [
        title && /* @__PURE__ */ jsx13("title", { children: title }),
        d && /* @__PURE__ */ jsx13("path", { d })
      ]
    }
  );
};

// src/ui/components/Content/StatCard/StatCard.tsx
import { jsx as jsx14, jsxs as jsxs6 } from "react/jsx-runtime";
var TopRow = styled22.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing[2]};
  margin-bottom: ${({ theme }) => theme.spacing[2]};
`;
var LabelText = styled22.span`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text.muted};
`;
var IconBox = styled22.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radii.base};
  background-color: ${({ theme }) => theme.colors.primary.subtle};
  color: ${({ theme }) => theme.colors.primary.base};
`;
var BottomRow = styled22.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing[2]};
`;
var ValueNumber = styled22.strong`
  font-size: ${({ theme }) => theme.typography.sizes["lg"]};
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.text.heading};
  line-height: 1.1;
  white-space: nowrap;
`;
var StatCard = ({ label, value, icon, trend, trendVariant = "success", ...rest }) => {
  return /* @__PURE__ */ jsx14(Card, { $bordered: true, $elevation: "sm", ...rest, children: /* @__PURE__ */ jsxs6(Card.Body, { style: { padding: "0.75rem" }, children: [
    /* @__PURE__ */ jsxs6(TopRow, { children: [
      /* @__PURE__ */ jsx14(LabelText, { children: label }),
      /* @__PURE__ */ jsx14(IconBox, { children: /* @__PURE__ */ jsx14(Icon5, { name: icon, size: 20 }) })
    ] }),
    /* @__PURE__ */ jsxs6(BottomRow, { children: [
      /* @__PURE__ */ jsx14(ValueNumber, { children: value }),
      trend && /* @__PURE__ */ jsx14(Badge, { $variant: trendVariant, $pill: true, style: { fontSize: "0.67rem" }, children: trend })
    ] })
  ] }) });
};

// src/ui/components/Content/Table/Table.tsx
import { styled as styled23, css as css9 } from "styled-components";
var Table = styled23.table`
  width: 100%;
  caption-side: bottom;
  border-collapse: collapse;
  vertical-align: middle;
  font-size: ${({ $dense, theme }) => $dense ? theme.typography.sizes.sm : theme.typography.sizes.base};
  color: ${({ theme }) => theme.colors.text.body};
  background-color: ${({ theme }) => theme.colors.background.surface};

  ${({ $bordered, theme }) => $bordered && css9`
      border: 1px solid ${theme.colors.border.default};
    `}

  ${({ $striped, theme }) => $striped && css9`
      & > tbody > tr:nth-of-type(odd) {
        background-color: ${theme.colors.background.surfaceHover};
      }
    `}

  ${({ $hoverable, theme }) => $hoverable && css9`
      & > tbody > tr:hover {
        background-color: ${theme.colors.background.surfaceActive};
      }
    `}
`;

// src/ui/components/Content/Table/TBody.tsx
import { styled as styled24 } from "styled-components";
var Tbody = styled24.tbody`
  & > tr:not(:last-child) {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
  }
`;

// src/ui/components/Content/Table/Td.tsx
import { styled as styled25, css as css10 } from "styled-components";
var cellShared = css10`
  padding: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[3]}`};
  text-align: ${({ $align = "left" }) => $align};
  ${({ $width }) => $width && `width: ${typeof $width === "number" ? `${$width}px` : $width};`}
`;
var Td = styled25.td`
  ${cellShared}
`;

// src/ui/components/Content/Table/TFoot.tsx
import { styled as styled26 } from "styled-components";
var Tfoot = styled26.tfoot`
  border-top: 2px solid ${({ theme }) => theme.colors.border.default};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
`;

// src/ui/components/Content/Table/Th.tsx
import { styled as styled27, css as css11 } from "styled-components";
var cellShared2 = css11`
  padding: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[3]}`};
  text-align: ${({ $align = "left" }) => $align};
  ${({ $width }) => $width && `width: ${typeof $width === "number" ? `${$width}px` : $width};`}
`;
var Th = styled27.th`
  ${cellShared2}
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

// src/ui/components/Content/Table/Thead.tsx
import { styled as styled28 } from "styled-components";
var Thead = styled28.thead`
  border-bottom: 2px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
`;

// src/ui/components/Content/Table/TRow.tsx
import { styled as styled29, css as css12 } from "styled-components";
var TRow = styled29.tr`
  transition: background-color 0.15s ease;

  ${({ $selected, theme }) => $selected && css12`
      background-color: ${theme.colors.primary.subtle} !important;
    `}
`;

// src/ui/components/Embed/Image.tsx
import { styled as styled30, css as css13 } from "styled-components";
var Image = styled30.img.attrs((props) => ({
  loading: props.loading || "lazy"
}))`
  display: block;
  max-width: ${({ $fluid = true }) => $fluid ? "100%" : "none"};
  height: ${({ $fluid = true, height }) => $fluid && !height ? "auto" : void 0};

  ${({ $fit }) => $fit && css13`
      object-fit: ${$fit};
    `}

  ${({ $aspectRatio }) => $aspectRatio && css13`
      aspect-ratio: ${$aspectRatio};
    `}

  ${({ $radius, theme }) => $radius && css13`
      border-radius: ${theme.radii[$radius]};
    `}

  ${({ $thumbnail, theme }) => $thumbnail && css13`
      padding: ${theme.spacing[1]};
      background-color: ${theme.colors.background.surface};
      border: 1px solid ${theme.colors.border.default};
      border-radius: ${theme.radii.base};
      box-shadow: ${theme.shadows.sm};
    `}
`;

// src/ui/components/Embed/Figure.tsx
import "react";
import { styled as styled31 } from "styled-components";
import { jsx as jsx15, jsxs as jsxs7 } from "react/jsx-runtime";
var FigureCaption = styled31.figcaption`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
  text-align: ${({ $align = "start" }) => $align};
  margin-top: ${({ $position = "bottom", theme }) => $position === "bottom" ? theme.spacing[2] : "0"};
  margin-bottom: ${({ $position = "bottom", theme }) => $position === "top" ? theme.spacing[2] : "0"};
`;
var StyledFigure = styled31.figure`
  margin: 0;
  display: inline-flex;
  flex-direction: column;
  max-width: 100%;
`;
var Figure = ({
  caption,
  captionAlign = "start",
  captionPosition = "bottom",
  children,
  ...rest
}) => {
  return /* @__PURE__ */ jsxs7(StyledFigure, { ...rest, children: [
    caption && captionPosition === "top" && /* @__PURE__ */ jsx15(FigureCaption, { $align: captionAlign, $position: "top", children: caption }),
    children,
    caption && captionPosition === "bottom" && /* @__PURE__ */ jsx15(FigureCaption, { $align: captionAlign, $position: "bottom", children: caption })
  ] });
};
Figure.Caption = FigureCaption;

// src/ui/components/Embed/Video.tsx
import "react";
import { styled as styled32, css as css14 } from "styled-components";
import { Fragment as Fragment2, jsx as jsx16, jsxs as jsxs8 } from "react/jsx-runtime";
var StyledVideo = styled32.video`
  display: block;
  max-width: ${({ $fluid = true }) => $fluid ? "100%" : "none"};
  width: ${({ $fluid = true, width }) => $fluid && !width ? "100%" : void 0};
  height: ${({ $fluid = true, height }) => $fluid && !height ? "auto" : void 0};

  ${({ $fit }) => $fit && css14`
      object-fit: ${$fit};
    `}

  ${({ $aspectRatio }) => $aspectRatio && css14`
      aspect-ratio: ${$aspectRatio};
    `}

  ${({ $radius, theme }) => $radius && css14`
      border-radius: ${theme.radii[$radius]};
    `}
`;
var Video = ({
  sources = [],
  src,
  fluid = true,
  fit,
  aspectRatio,
  radius,
  fallbackUrl,
  fallbackText,
  controls = true,
  children,
  ...props
}) => {
  const downloadLink = fallbackUrl || sources[0]?.src || (typeof src === "string" ? src : void 0);
  return /* @__PURE__ */ jsxs8(
    StyledVideo,
    {
      $fluid: fluid,
      $fit: fit,
      $aspectRatio: aspectRatio,
      $radius: radius,
      controls,
      src,
      ...props,
      children: [
        sources.map((source, index) => /* @__PURE__ */ jsx16("source", { src: source.src, type: source.type }, `${source.src}-${index}`)),
        children,
        /* @__PURE__ */ jsx16("p", { children: fallbackText ?? /* @__PURE__ */ jsxs8(Fragment2, { children: [
          "Votre navigateur ne prend pas en charge les vid\xE9os HTML5. Voici",
          " ",
          downloadLink && /* @__PURE__ */ jsx16("a", { href: downloadLink, download: true, children: "un lien pour t\xE9l\xE9charger la vid\xE9o" }),
          "."
        ] }) })
      ]
    }
  );
};

// src/ui/components/Embed/Carousel/Carousel.tsx
import { Children, useCallback, useEffect, useState as useState3 } from "react";
import { styled as styled36, css as css15 } from "styled-components";

// src/ui/components/Embed/Carousel/CarouselIndicator.tsx
import { styled as styled33 } from "styled-components";
import { jsx as jsx17 } from "react/jsx-runtime";
var IndicatorsContainer = styled33.div`
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: ${({ theme }) => theme.spacing[1.5]};
  z-index: 2;
`;
var Dot = styled33.button`
  width: 8px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ $active, theme }) => $active ? theme.colors.primary.base : theme.colors.white};
  opacity: ${({ $active }) => $active ? 1 : 0.5};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;
var CarouselIndicator = ({ total, currentIndex, onSelect, ...rest }) => {
  if (total <= 1) return null;
  return /* @__PURE__ */ jsx17(IndicatorsContainer, { role: "tablist", ...rest, children: Array.from({ length: total }).map((_, idx) => /* @__PURE__ */ jsx17(
    Dot,
    {
      type: "button",
      role: "tab",
      "aria-selected": currentIndex === idx,
      "aria-label": `Aller \xE0 la diapositive ${idx + 1}`,
      $active: currentIndex === idx,
      onClick: () => onSelect(idx)
    },
    idx
  )) });
};

// src/ui/components/Embed/Carousel/CarouselItem.tsx
import { styled as styled34 } from "styled-components";
var CarouselItem = styled34.div`
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
`;

// src/ui/components/Embed/Carousel/CarouselSlide.tsx
import { styled as styled35 } from "styled-components";
import { jsx as jsx18 } from "react/jsx-runtime";
var Track = styled35.div`
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.35s cubic-bezier(0.25, 1, 0.5, 1);
  transform: translateX(-${({ $currentIndex }) => $currentIndex * 100}%);
`;
var CarouselSlide = ({ currentIndex, children, ...rest }) => {
  return /* @__PURE__ */ jsx18(Track, { $currentIndex: currentIndex, ...rest, children });
};

// src/ui/components/Embed/Carousel/Carousel.tsx
import { Fragment as Fragment3, jsx as jsx19, jsxs as jsxs9 } from "react/jsx-runtime";
var Viewport = styled36.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.base};
  background-color: ${({ theme }) => theme.colors.background.surfaceActive};

  ${({ $aspectRatio }) => $aspectRatio && css15`
      aspect-ratio: ${$aspectRatio};
    `}
`;
var NavButton = styled36(IconButton)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $direction }) => $direction === "left" ? "left: 12px;" : "right: 12px;"}
  z-index: 2;
  background-color: ${({ theme }) => theme.colors.background.surface};
  box-shadow: ${({ theme }) => theme.shadows.md};
  opacity: 0.85;

  &:hover:not(:disabled) {
    opacity: 1;
  }
`;
var BaseCarousel = ({
  aspectRatio = "16/9",
  showIndicators = true,
  showArrows = true,
  defaultIndex = 0,
  autoplay = false,
  slideInterval = 4e3,
  children,
  ...rest
}) => {
  const [currentIndex, setCurrentIndex] = useState3(defaultIndex);
  const [isPaused, setIsPaused] = useState3(false);
  const items = Children.toArray(children);
  const total = items.length;
  const prev = useCallback(() => {
    setCurrentIndex((c) => c > 0 ? c - 1 : total - 1);
  }, [total]);
  const next = useCallback(() => {
    setCurrentIndex((c) => c < total - 1 ? c + 1 : 0);
  }, [total]);
  useEffect(() => {
    if (!autoplay || isPaused || total <= 1 || slideInterval <= 0) return;
    const timer = setInterval(next, slideInterval);
    return () => clearInterval(timer);
  }, [autoplay, isPaused, total, slideInterval, next]);
  if (total === 0) return null;
  return /* @__PURE__ */ jsxs9(
    Viewport,
    {
      $aspectRatio: aspectRatio,
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false),
      ...rest,
      children: [
        /* @__PURE__ */ jsx19(CarouselSlide, { currentIndex, children: items }),
        showArrows && total > 1 && /* @__PURE__ */ jsxs9(Fragment3, { children: [
          /* @__PURE__ */ jsx19(
            NavButton,
            {
              $direction: "left",
              name: "chevron-left",
              size: "sm",
              round: true,
              "aria-label": "Diapositive pr\xE9c\xE9dente",
              onClick: prev
            }
          ),
          /* @__PURE__ */ jsx19(
            NavButton,
            {
              $direction: "right",
              name: "chevron-right",
              size: "sm",
              round: true,
              "aria-label": "Diapositive suivante",
              onClick: next
            }
          )
        ] }),
        showIndicators && /* @__PURE__ */ jsx19(CarouselIndicator, { total, currentIndex, onSelect: setCurrentIndex })
      ]
    }
  );
};
var Carousel = Object.assign(BaseCarousel, {
  Item: CarouselItem,
  Slide: CarouselSlide,
  Indicator: CarouselIndicator
});

// src/ui/components/Embed/Gallery/Gallery.tsx
import { styled as styled38 } from "styled-components";

// src/ui/components/Embed/Gallery/GalleryItem.tsx
import { styled as styled37, css as css16 } from "styled-components";
var GalleryItem = styled37.div`
  break-inside: avoid;
  page-break-inside: avoid;
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border-radius: ${({ $radius = "base", theme }) => theme.radii[$radius]};

  ${({ $hoverZoom }) => $hoverZoom && css16`
      & img,
      & video {
        transition: transform 0.3s ease;
      }

      &:hover img,
      &:hover video {
        transform: scale(1.03);
      }
    `}
`;

// src/ui/components/Embed/Gallery/Gallery.tsx
var StyledGallery = styled38.div.attrs((props) => ({
  as: props.as || "div"
}))`
  width: 100%;
  columns: ${({ $columns = 3, $minColumnWidth = "260px" }) => `${$columns} ${$minColumnWidth}`};
  column-gap: ${({ $gap, theme }) => $gap || theme.spacing[4]};
  ${({ $rule }) => $rule && `column-rule: ${$rule};`}

  & > * {
    break-inside: avoid;
    margin-bottom: ${({ $gap, theme }) => $gap || theme.spacing[4]};
  }
`;
var Gallery = Object.assign(StyledGallery, {
  Item: GalleryItem
});

// src/ui/components/Feedback/Alert/Alert.tsx
import { Icon as Icon6 } from "core-react/icons";
import { styled as styled39, css as css17 } from "styled-components";
import { jsx as jsx20, jsxs as jsxs10 } from "react/jsx-runtime";
var variantIcons = {
  primary: "information",
  success: "check-circle",
  warning: "alert",
  danger: "alert-circle",
  info: "information"
};
var AlertContainer = styled39.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-radius: ${({ theme }) => theme.radii.base};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};

  ${({ $variant, theme }) => {
  const role = theme.colors[$variant];
  return css17`
      background-color: ${role.subtle};
      border: 1px solid ${role.dark}30;
      color: ${role.emphasis};

      & > i {
        color: ${role.base};
      }
    `;
}}
`;
var ContentWrapper2 = styled39.div`
  flex: 1 1 auto;
  min-width: 0;
`;
var AlertTitle = styled39.strong`
  display: block;
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing[1]};
`;
var Alert = ({
  variant = "info",
  title,
  onClose,
  showIcon = true,
  children,
  ...rest
}) => {
  return /* @__PURE__ */ jsxs10(AlertContainer, { $variant: variant, role: "alert", ...rest, children: [
    showIcon && /* @__PURE__ */ jsx20(Icon6, { name: variantIcons[variant], size: 20 }),
    /* @__PURE__ */ jsxs10(ContentWrapper2, { children: [
      title && /* @__PURE__ */ jsx20(AlertTitle, { children: title }),
      /* @__PURE__ */ jsx20("div", { children })
    ] }),
    onClose && /* @__PURE__ */ jsx20(IconButton, { name: "close", size: "sm", variant: "ghost", "aria-label": "Fermer", onClick: onClose })
  ] });
};

// src/ui/components/Feedback/Drawer/Drawer.tsx
import { useEffect as useEffect2 } from "react";
import { createPortal } from "react-dom";
import { styled as styled41, css as css18, keyframes as keyframes2 } from "styled-components";

// src/ui/components/Feedback/Drawer/DrawerSubcomponents.tsx
import { styled as styled40 } from "styled-components";
import { jsx as jsx21, jsxs as jsxs11 } from "react/jsx-runtime";
var HeaderBox = styled40.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing[3.5]} ${theme.spacing[4]}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
`;
var Title = styled40.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
`;
var DrawerHeader = ({ title, onClose, children, ...rest }) => /* @__PURE__ */ jsxs11(HeaderBox, { ...rest, children: [
  title ? /* @__PURE__ */ jsx21(Title, { children: title }) : children,
  onClose && /* @__PURE__ */ jsx21(IconButton, { name: "close", size: "sm", variant: "ghost", "aria-label": "Fermer le panneau", onClick: onClose })
] });
var DrawerBody = styled40.div`
  flex: 1;
  padding: ${({ theme }) => theme.spacing[4]};
  overflow-y: auto;
  color: ${({ theme }) => theme.colors.text.body};
`;
var DrawerFooter = styled40.footer`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing[2.5]};
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-top: 1px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
`;

// src/ui/components/Feedback/Drawer/Drawer.tsx
import { jsx as jsx22 } from "react/jsx-runtime";
var fadeIn = keyframes2`
  from { opacity: 0; }
  to { opacity: 1; }
`;
var Backdrop = styled41.div`
  position: fixed;
  inset: 0;
  z-index: 1050;
  background-color: rgba(18, 18, 26, 0.5);
  backdrop-filter: blur(2px);
  animation: ${fadeIn} 0.2s ease-out;
`;
var Panel = styled41.aside`
  position: fixed;
  top: 0;
  bottom: 0;
  ${({ $placement }) => $placement === "right" ? "right: 0;" : "left: 0;"}
  z-index: 1051;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${({ $width }) => $width};
  background-color: ${({ theme }) => theme.colors.background.surface};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border-left: ${({ $placement, theme }) => $placement === "right" ? `1px solid ${theme.colors.border.default}` : "none"};
  border-right: ${({ $placement, theme }) => $placement === "left" ? `1px solid ${theme.colors.border.default}` : "none"};

  ${({ $placement }) => css18`
    animation: ${keyframes2`
      from { transform: translateX(${$placement === "right" ? "100%" : "-100%"}); }
      to { transform: translateX(0); }
    `}
      0.25s cubic-bezier(0.16, 1, 0.3, 1);
  `}
`;
var DrawerRoot = ({
  isOpen,
  onClose,
  placement = "right",
  width = "420px",
  closeOnBackdrop = true,
  children,
  ...rest
}) => {
  useEffect2(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);
  if (!isOpen || typeof document === "undefined") return null;
  return createPortal(
    /* @__PURE__ */ jsx22(
      Backdrop,
      {
        onClick: (e) => {
          if (closeOnBackdrop && e.target === e.currentTarget) onClose();
        },
        children: /* @__PURE__ */ jsx22(Panel, { $placement: placement, $width: width, role: "dialog", "aria-modal": "true", ...rest, children })
      }
    ),
    document.body
  );
};
var Drawer = Object.assign(DrawerRoot, {
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter
});

// src/ui/components/Feedback/Loading/Loading.tsx
import { styled as styled42, keyframes as keyframes3 } from "styled-components";
import { jsx as jsx23, jsxs as jsxs12 } from "react/jsx-runtime";
var spin = keyframes3`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;
var sizeMap = {
  sm: 16,
  base: 24,
  lg: 36
};
var SpinnerSvg = styled42.svg`
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  animation: ${spin} 0.8s linear infinite;
  color: ${({ $color, theme }) => $color || theme.colors.primary.base};
`;
var Loading = ({ size = "base", color, label = "Chargement en cours\u2026", ...rest }) => {
  const dimension = sizeMap[size];
  return /* @__PURE__ */ jsxs12(
    SpinnerSvg,
    {
      $size: dimension,
      $color: color,
      viewBox: "0 0 24 24",
      fill: "none",
      role: "status",
      "aria-label": label,
      ...rest,
      children: [
        /* @__PURE__ */ jsx23("circle", { cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "3", opacity: "0.2" }),
        /* @__PURE__ */ jsx23(
          "path",
          {
            fill: "currentColor",
            d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          }
        )
      ]
    }
  );
};

// src/ui/components/Feedback/Modal/ConfirmDialog.tsx
import { Icon as Icon7 } from "core-react/icons";
import { styled as styled47, useTheme } from "styled-components";

// src/ui/components/Feedback/Modal/Modal.tsx
import { useEffect as useEffect3 } from "react";
import { createPortal as createPortal2 } from "react-dom";
import { styled as styled46, keyframes as keyframes4 } from "styled-components";

// src/ui/components/Feedback/Modal/ModalBody.tsx
import { styled as styled43 } from "styled-components";
var ModalBody = styled43.div`
  padding: ${({ theme }) => theme.spacing[4]};
  overflow-y: auto;
  max-height: calc(85vh - 120px);
  color: ${({ theme }) => theme.colors.text.body};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;

// src/ui/components/Feedback/Modal/ModalFooter.tsx
import { styled as styled44 } from "styled-components";
var ModalFooter = styled44.footer`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing[2.5]};
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-top: 1px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
`;

// src/ui/components/Feedback/Modal/ModalHeader.tsx
import { styled as styled45 } from "styled-components";
import { jsx as jsx24, jsxs as jsxs13 } from "react/jsx-runtime";
var HeaderWrapper = styled45.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing[3.5]} ${theme.spacing[4]}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
`;
var Title2 = styled45.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
`;
var ModalHeader = ({ title, onClose, children, ...rest }) => {
  return /* @__PURE__ */ jsxs13(HeaderWrapper, { ...rest, children: [
    title ? /* @__PURE__ */ jsx24(Title2, { children: title }) : children,
    onClose && /* @__PURE__ */ jsx24(
      IconButton,
      {
        name: "close",
        size: "sm",
        variant: "ghost",
        "aria-label": "Fermer la bo\xEEte de dialogue",
        onClick: onClose
      }
    )
  ] });
};

// src/ui/components/Feedback/Modal/Modal.tsx
import { jsx as jsx25 } from "react/jsx-runtime";
var fadeIn2 = keyframes4`
  from { opacity: 0; }
  to { opacity: 1; }
`;
var popIn = keyframes4`
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
`;
var Backdrop2 = styled46.div`
  position: fixed;
  inset: 0;
  background-color: rgba(18, 18, 26, 0.55);
  backdrop-filter: blur(2px);
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.spacing[4]};
  animation: ${fadeIn2} 0.15s ease-out;
`;
var ContentPanel = styled46.div`
  position: relative;
  width: 100%;
  max-width: ${({ $maxWidth }) => $maxWidth};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  animation: ${popIn} 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
`;
var ModalRoot = ({
  isOpen,
  onClose,
  maxWidth = "520px",
  closeOnBackdrop = true,
  children,
  ...rest
}) => {
  useEffect3(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);
  if (!isOpen || typeof document === "undefined") return null;
  return createPortal2(
    /* @__PURE__ */ jsx25(
      Backdrop2,
      {
        onClick: (e) => {
          if (closeOnBackdrop && e.target === e.currentTarget) {
            onClose();
          }
        },
        children: /* @__PURE__ */ jsx25(ContentPanel, { $maxWidth: maxWidth, role: "dialog", "aria-modal": "true", ...rest, children })
      }
    ),
    document.body
  );
};
var Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter
});

// src/ui/components/Feedback/Modal/ConfirmDialog.tsx
import { jsx as jsx26, jsxs as jsxs14 } from "react/jsx-runtime";
var MessageContainer = styled47.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme }) => `${theme.spacing[3]} 0`};
`;
var MessageText = styled47.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.body};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;
var ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  variant = "danger",
  loading = false
}) => {
  const theme = useTheme();
  return /* @__PURE__ */ jsxs14(Modal, { isOpen, onClose, maxWidth: "420px", children: [
    /* @__PURE__ */ jsx26(Modal.Header, { title, onClose }),
    /* @__PURE__ */ jsx26(Modal.Body, { children: /* @__PURE__ */ jsxs14(MessageContainer, { children: [
      /* @__PURE__ */ jsx26(
        Icon7,
        {
          name: variant === "danger" ? "alert-circle" : "help-circle",
          size: 40,
          color: variant === "danger" ? theme.colors.danger.base : theme.colors.warning.base
        }
      ),
      /* @__PURE__ */ jsx26(MessageText, { children: message })
    ] }) }),
    /* @__PURE__ */ jsxs14(Modal.Footer, { children: [
      /* @__PURE__ */ jsx26(Button, { $variant: "ghost", onClick: onClose, disabled: loading, children: cancelLabel }),
      /* @__PURE__ */ jsx26(Button, { $variant: variant === "danger" ? "danger" : "primary", onClick: onConfirm, $loading: loading, children: confirmLabel })
    ] })
  ] });
};

// src/ui/components/Feedback/Modal/Dialog.tsx
import { styled as styled48 } from "styled-components";
import { jsx as jsx27 } from "react/jsx-runtime";
var DialogContent = styled48.div`
  padding: ${({ theme }) => theme.spacing[5]};
  text-align: center;
`;
var Dialog = ({ children, maxWidth = "420px", ...rest }) => {
  return /* @__PURE__ */ jsx27(Modal, { maxWidth, ...rest, children: /* @__PURE__ */ jsx27(DialogContent, { children }) });
};

// src/ui/components/Feedback/Progress/Progress.tsx
import { styled as styled49 } from "styled-components";
import { jsx as jsx28 } from "react/jsx-runtime";
var Track2 = styled49.div`
  width: 100%;
  height: ${({ $height }) => $height};
  background-color: ${({ theme }) => theme.colors.background.surfaceActive};
  border-radius: ${({ theme }) => theme.radii.pill};
  overflow: hidden;
`;
var Bar = styled49.div`
  height: 100%;
  width: ${({ $value }) => `${Math.min(Math.max($value, 0), 100)}%`};
  background-color: ${({ $variant, theme }) => {
  const colorOption = theme.colors[$variant];
  if (colorOption && typeof colorOption === "object" && "base" in colorOption) {
    return colorOption.base;
  }
  return theme.colors.primary.base;
}};
  border-radius: inherit;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;
var Progress = ({ value, height = "6px", variant = "primary", ...rest }) => {
  return /* @__PURE__ */ jsx28(
    Track2,
    {
      $height: height,
      role: "progressbar",
      "aria-valuenow": value,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      ...rest,
      children: /* @__PURE__ */ jsx28(Bar, { $value: value, $variant: variant })
    }
  );
};

// src/ui/components/Feedback/Skeleton/Skeleton.tsx
import { styled as styled50 } from "styled-components";

// src/ui/components/Feedback/Skeleton/skeletonStyles.ts
import { css as css19, keyframes as keyframes5 } from "styled-components";
var toCssSize = (value) => typeof value === "number" ? `${value}px` : value;
var shimmerMove = keyframes5`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;
var pulse = keyframes5`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;
var skeletonSurface = css19`
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.background.surfaceActive};

  ${({ $animation = "shimmer" }) => $animation === "pulse" && css19`
      animation: ${pulse} 1.6s ease-in-out infinite;
    `}

  ${({ $animation = "shimmer", theme }) => $animation === "shimmer" && css19`
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        transform: translateX(-100%);
        background: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, ${theme.colors.primary.base} 10%, transparent) 40%,
          color-mix(in srgb, ${theme.colors.background.surface} 60%, transparent) 50%,
          color-mix(in srgb, ${theme.colors.primary.base} 10%, transparent) 60%,
          transparent 100%
        );
        animation: ${shimmerMove} 1.8s ease-in-out infinite;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;

// src/ui/components/Feedback/Skeleton/Skeleton.tsx
import { jsx as jsx29, jsxs as jsxs15 } from "react/jsx-runtime";
var Skeleton = styled50.div.attrs({ "aria-hidden": true })`
  ${skeletonSurface}
  display: block;
  width: ${({ $width = "100%" }) => toCssSize($width)};
  height: ${({ $height, $variant = "text" }) => {
  if ($height !== void 0) return toCssSize($height);
  return $variant === "text" ? "1rem" : "100%";
}};
  border-radius: ${({ $radius, $variant = "text", theme }) => {
  if ($radius !== void 0) return toCssSize($radius);
  if ($variant === "circular") return theme.radii.full;
  if ($variant === "rounded") return theme.radii.xl;
  if ($variant === "text") return theme.radii.sm;
  return theme.radii.base;
}};
`;
var SkeletonLine = styled50.div.attrs({ "aria-hidden": true })`
  ${skeletonSurface}
  display: block;
  width: ${({ $width = "100%" }) => toCssSize($width)};
  height: ${({ $height = "0.75rem" }) => toCssSize($height)};
  border-radius: ${({ theme }) => theme.radii.full};
`;
var SkeletonCircle = styled50.div.attrs({ "aria-hidden": true })`
  ${skeletonSurface}
  display: block;
  width: ${({ $size = 40 }) => toCssSize($size)};
  height: ${({ $size = 40 }) => toCssSize($size)};
  border-radius: ${({ theme }) => theme.radii.full};
`;
var TextStack = styled50.div.attrs({ "aria-hidden": true })`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => toCssSize($gap)};
  width: 100%;
`;
var SkeletonText = ({
  lines = 3,
  widths,
  $lastLineWidth = "60%",
  $lineHeight = "0.75rem",
  $gap = "0.625rem",
  $animation,
  ...rest
}) => {
  const lineWidths = widths ?? Array.from(
    { length: Math.max(1, lines) },
    (_, index) => index === lines - 1 && lines > 1 ? $lastLineWidth : "100%"
  );
  return /* @__PURE__ */ jsx29(TextStack, { $gap, ...rest, children: lineWidths.map((width, index) => /* @__PURE__ */ jsx29(SkeletonLine, { $width: width, $height: $lineHeight, $animation }, index)) });
};
var VisuallyHidden = styled50.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;
var SkeletonGroup = ({
  label = "Chargement\u2026",
  children,
  as: Component = "div",
  ...rest
}) => /* @__PURE__ */ jsxs15(Component, { role: "status", "aria-live": "polite", "aria-busy": "true", ...rest, children: [
  /* @__PURE__ */ jsx29(VisuallyHidden, { children: label }),
  children
] });

// src/ui/components/Feedback/Toast/Toast.tsx
import { Icon as Icon8 } from "core-react/icons";
import { styled as styled51, css as css20, keyframes as keyframes6 } from "styled-components";
import { jsx as jsx30, jsxs as jsxs16 } from "react/jsx-runtime";
var slideIn = keyframes6`
  from { opacity: 0; transform: translateX(100%); }
  to { opacity: 1; transform: translateX(0); }
`;
var toastIcons = {
  info: "information",
  success: "check-circle",
  warning: "alert",
  danger: "alert-circle"
};
var ToastWrapper = styled51.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing[3]};
  min-width: 300px;
  max-width: 420px;
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  animation: ${slideIn} 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: auto;

  ${({ $variant, theme }) => {
  const role = theme.colors[$variant];
  return css20`
      border-left: 4px solid ${role.base};
      & > i {
        color: ${role.base};
      }
    `;
}}
`;
var Content = styled51.div`
  flex: 1 1 auto;
  min-width: 0;
  color: ${({ theme }) => theme.colors.text.body};
`;
var ToastTitle = styled51.strong`
  display: block;
  color: ${({ theme }) => theme.colors.text.heading};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing[0.5]};
`;
var Toast = ({ variant = "info", title, onClose, children, ...rest }) => {
  return /* @__PURE__ */ jsxs16(ToastWrapper, { $variant: variant, role: "status", ...rest, children: [
    /* @__PURE__ */ jsx30(Icon8, { name: toastIcons[variant], size: 20 }),
    /* @__PURE__ */ jsxs16(Content, { children: [
      title && /* @__PURE__ */ jsx30(ToastTitle, { children: title }),
      /* @__PURE__ */ jsx30("div", { children })
    ] }),
    onClose && /* @__PURE__ */ jsx30(
      IconButton,
      {
        name: "close",
        size: "sm",
        variant: "ghost",
        "aria-label": "Fermer la notification",
        onClick: onClose
      }
    )
  ] });
};

// src/ui/components/Feedback/Toast/ToastContainer.tsx
import { createPortal as createPortal3 } from "react-dom";
import { styled as styled52 } from "styled-components";

// src/ui/components/Feedback/Toast/useToast.tsx
import { useSyncExternalStore } from "react";
var listeners = /* @__PURE__ */ new Set();
var state;
var setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
};
var removeToast = (id) => setState({ toasts: state.toasts.filter((toast) => toast.id !== id) });
var addToast = (toast) => {
  const id = Math.random().toString(36).substring(2, 9);
  const duration = toast.duration ?? 4e3;
  setState({ toasts: [...state.toasts, { ...toast, id }] });
  if (duration > 0) setTimeout(() => removeToast(id), duration);
  return id;
};
state = { toasts: [], addToast, removeToast };
var serverState = { toasts: [], addToast, removeToast };
var subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
var useToastStore = Object.assign(
  (selector) => useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(serverState)
  ),
  { getState: () => state, subscribe }
);
var useToast = () => ({
  toast: addToast,
  success: (message, title) => addToast({ message, title, variant: "success" }),
  error: (message, title) => addToast({ message, title, variant: "danger" }),
  warning: (message, title) => addToast({ message, title, variant: "warning" }),
  info: (message, title) => addToast({ message, title, variant: "info" }),
  dismiss: removeToast
});

// src/ui/components/Feedback/Toast/ToastContainer.tsx
import { jsx as jsx31 } from "react/jsx-runtime";
var Viewport2 = styled52.div`
  position: fixed;
  bottom: ${({ theme }) => theme.spacing[4]};
  right: ${({ theme }) => theme.spacing[4]};
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2.5]};
  pointer-events: none;
`;
var ToastContainer = () => {
  const toasts = useToastStore((state2) => state2.toasts);
  const removeToast2 = useToastStore((state2) => state2.removeToast);
  if (toasts.length === 0 || typeof document === "undefined") return null;
  return createPortal3(
    /* @__PURE__ */ jsx31(Viewport2, { "aria-live": "polite", children: toasts.map((t) => /* @__PURE__ */ jsx31(Toast, { variant: t.variant, title: t.title, onClose: () => removeToast2(t.id), children: t.message }, t.id)) }),
    document.body
  );
};

// src/ui/components/Feedback/Tooltip/Tooltip.tsx
import "react";
import { styled as styled53, css as css21 } from "styled-components";
import { jsx as jsx32, jsxs as jsxs17 } from "react/jsx-runtime";
var Bubble = styled53.span`
  position: absolute;
  z-index: 1200;
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.palettes.neutral[900]};
  border-radius: ${({ theme }) => theme.radii.sm};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;

  ${({ $placement }) => {
  switch ($placement) {
    case "bottom":
      return css21`
          top: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%) translateY(-4px);
        `;
    case "left":
      return css21`
          right: calc(100% + 6px);
          top: 50%;
          transform: translateY(-50%) translateX(4px);
        `;
    case "right":
      return css21`
          left: calc(100% + 6px);
          top: 50%;
          transform: translateY(-50%) translateX(-4px);
        `;
    case "top":
    default:
      return css21`
          bottom: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%) translateY(4px);
        `;
  }
}}
`;
var Wrapper = styled53.span`
  position: relative;
  display: inline-flex;

  &:hover > ${Bubble}, &:focus-within > ${Bubble} {
    opacity: 1;
    transform: ${({ children }) => children ? "translateX(-50%) translateY(0)" : "none"};
  }
`;
var Tooltip = ({ content, placement = "top", children, ...rest }) => {
  return /* @__PURE__ */ jsxs17(Wrapper, { ...rest, children: [
    children,
    /* @__PURE__ */ jsx32(Bubble, { $placement: placement, role: "tooltip", children: content })
  ] });
};

// src/ui/components/Forms/Autocomplete/Autocomplete.tsx
import { forwardRef, useCallback as useCallback2, useId as useId2, useMemo as useMemo2, useRef as useRef3, useState as useState4 } from "react";
import { mergeRefs } from "core-react";
import { Icon as Icon10 } from "core-react/icons";

// src/ui/components/Forms/HelperText.tsx
import { styled as styled54 } from "styled-components";
var HelperText = styled54.span`
  display: block;
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  margin-top: ${({ theme }) => theme.spacing[1]};
  color: ${({ $state, theme }) => {
  switch ($state) {
    case "invalid":
      return theme.colors.danger.base;
    case "valid":
      return theme.colors.success.base;
    default:
      return theme.colors.text.muted;
  }
}};
`;

// src/ui/components/Forms/Label.tsx
import { styled as styled55 } from "styled-components";
var Label = styled55.label`
  display: inline-block;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text.heading};
  margin-bottom: ${({ theme }) => theme.spacing[1]};
  cursor: pointer;

  ${({ $required, theme }) => $required && `
    &::after {
      content: ' *';
      color: ${theme.colors.danger.base};
    }
  `}
`;

// src/ui/components/Forms/Autocomplete/autocomplete.types.ts
var DEFAULT_AUTOCOMPLETE_LABELS = {
  empty: "Aucun r\xE9sultat",
  loading: "Recherche\u2026",
  clear: "Effacer",
  results: (count) => count === 0 ? "Aucun r\xE9sultat" : count === 1 ? "1 suggestion" : `${count} suggestions`,
  remove: (label) => `Retirer ${label}`,
  removed: (label) => `${label} retir\xE9`,
  create: (text) => `Ajouter \xAB ${text} \xBB`,
  duplicate: (label) => `${label} est d\xE9j\xE0 s\xE9lectionn\xE9`
};

// src/ui/components/Forms/Autocomplete/AutocompleteMenu.tsx
import { Fragment as Fragment4, useEffect as useEffect4 } from "react";
import { Icon as Icon9 } from "core-react/icons";

// src/ui/components/Forms/Autocomplete/autocompleteUtils.ts
import { sanitize } from "core-ts";
var fold = (source) => {
  let text = "";
  const starts = [];
  const ends = [];
  let index = 0;
  for (const char of source) {
    for (const folded of sanitize(char)) {
      text += folded;
      starts.push(index);
      ends.push(index + char.length);
    }
    index += char.length;
  }
  return { text, starts, ends };
};
var normalizeSearch = (value) => fold(value.trim()).text;
var isSameText = (a, b) => normalizeSearch(a) === normalizeSearch(b);
var findMatch = (label, query) => {
  const needle = normalizeSearch(query);
  if (!needle) return null;
  const haystack = fold(label);
  const at = haystack.text.indexOf(needle);
  if (at === -1) return null;
  return [haystack.starts[at] ?? 0, haystack.ends[at + needle.length - 1] ?? label.length];
};
var highlightMatch = (label, query) => {
  const range2 = findMatch(label, query);
  if (!range2) return [{ text: label, match: false }];
  const [start, end] = range2;
  return [
    { text: label.slice(0, start), match: false },
    { text: label.slice(start, end), match: true },
    { text: label.slice(end), match: false }
  ].filter((part) => part.text !== "");
};
var filterAutocompleteOptions = (options, query) => {
  const needle = normalizeSearch(query);
  if (!needle) return options;
  return options.map((option, index) => {
    const haystack = fold(option.label).text;
    const at = haystack.indexOf(needle);
    const rank = at === 0 ? 0 : /\s/.test(haystack[at - 1] ?? "") ? 1 : 2;
    return { option, index, at, rank };
  }).filter((entry) => entry.at !== -1).sort((a, b) => a.rank - b.rank || a.index - b.index).map((entry) => entry.option);
};
var splitFreeValues = (text, separators) => {
  const characters = separators.filter((separator) => separator.length === 1);
  const escaped = characters.map((character) => character.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")).join("");
  const pattern = new RegExp(`[\\n\\r${escaped}]+`);
  return text.split(pattern).map((part) => part.trim()).filter(Boolean);
};
var nextEnabledIndex = (disabled, from, step) => {
  const count = disabled.length;
  if (count === 0) return -1;
  let index = from;
  for (let attempt = 0; attempt < count; attempt += 1) {
    index = index < 0 ? step === 1 ? 0 : count - 1 : (index + step + count) % count;
    if (!disabled[index]) return index;
  }
  return -1;
};

// src/ui/components/Forms/Autocomplete/autocompleteStyles.ts
import { css as css22, keyframes as keyframes7, styled as styled56 } from "styled-components";
var SIZES2 = {
  sm: { minHeight: "2rem", padding: "0.125rem", item: "1.5rem", font: "xs" },
  md: { minHeight: "2.5rem", padding: "0.25rem", item: "1.75rem", font: "sm" },
  lg: { minHeight: "3rem", padding: "0.375rem", item: "2rem", font: "base" }
};
var FieldWrapper = styled56.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var Anchor = styled56.div`
  position: relative;
`;
var Control = styled56.div`
  --ac-border: ${({ theme, $invalid }) => $invalid ? theme.colors.danger.base : theme.colors.border.strong};
  --ac-focus: ${({ theme, $invalid }) => $invalid ? theme.colors.danger.base : theme.borders.focusRing.color};
  --ac-item: ${({ $size }) => SIZES2[$size].item};

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  min-height: ${({ $size }) => SIZES2[$size].minHeight};
  padding: ${({ $size }) => SIZES2[$size].padding};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid var(--ac-border);
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  font-size: ${({ theme, $size }) => theme.typography.sizes[SIZES2[$size].font]};
  cursor: text;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    --ac-border: ${({ theme, $invalid }) => $invalid ? theme.colors.danger.hover : theme.colors.text.body};
  }

  /* Anneau unique : bordure de 2px (1px + 1px d'ombre, sans décalage) et halo léger */
  &:focus-within {
    --ac-border: var(--ac-focus);
    box-shadow:
      0 0 0 1px var(--ac-focus),
      0 0 0 4px color-mix(in srgb, var(--ac-focus) 20%, transparent);
  }

  ${({ $disabled, theme }) => $disabled && css22`
      background-color: ${theme.colors.background.surfaceHover};
      box-shadow: none;
      cursor: not-allowed;
      opacity: 0.7;

      &:hover {
        --ac-border: ${theme.colors.border.strong};
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
var ControlInput = styled56.input`
  flex: 1 1 6rem;
  min-width: 6rem;
  height: var(--ac-item);
  margin: 0;
  padding: 0 ${({ theme }) => theme.spacing[2]};
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.text.body};
  font: inherit;

  /* L'anneau est porté par le contrôle : aucun contour sur le champ interne (prime sur le :focus-visible global) */
  &:focus,
  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
    opacity: 1;
  }

  &:disabled {
    cursor: not-allowed;
  }
`;
var ControlButton = styled56.button`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--ac-item);
  height: var(--ac-item);
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.muted};
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.body};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
var Chip = styled56.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  max-width: 100%;
  height: var(--ac-item);
  padding-inline: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[1]}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background-color: ${({ theme }) => theme.colors.primary.subtle};
  color: ${({ theme }) => theme.colors.primary.dark};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: 1;
  cursor: default;
`;
var ChipLabel = styled56.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
var ChipRemove = styled56.button`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: max(100%, var(--ac-item));
    height: max(100%, var(--ac-item));
    transform: translate(-50%, -50%);
  }

  &:hover {
    background-color: color-mix(in srgb, currentColor 14%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.borders.focusRing.color};
    outline-offset: 0;
    background-color: color-mix(in srgb, currentColor 14%, transparent);
  }
`;
var ColorDot = styled56.span`
  flex-shrink: 0;
  width: 0.625rem;
  height: 0.625rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 25%, transparent);
`;
var ItemBadge = styled56.span`
  flex-shrink: 0;
  padding: 0.125rem ${({ theme }) => theme.spacing[1.5]};
  border-radius: ${({ theme }) => theme.radii.pill};
  background-color: ${({ theme }) => theme.colors.tertiary.subtle};
  color: ${({ theme }) => theme.colors.tertiary.dark};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: 1.2;
  white-space: nowrap;
`;
var menuIn = keyframes7`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;
var MenuPanel = styled56.div`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing[1]});
  left: 0;
  right: 0;
  z-index: 1000;
  max-height: 16rem;
  padding: ${({ theme }) => theme.spacing[1]};
  overflow-y: auto;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.md};
  animation: ${menuIn} 0.15s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
var Listbox = styled56.ul`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;
var OptionBody = styled56.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`;
var OptionDescription = styled56.span`
  display: -webkit-box;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.regular};
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;
var OptionRow = styled56.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  min-height: 2.25rem;
  padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[2.5]}`};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.text.body};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme, $selected }) => $selected ? theme.typography.weights.semibold : theme.typography.weights.regular};
  cursor: pointer;
  user-select: none;

  /* Option active (clavier ou survol) : fond tonal du rôle primary, bien visible en clair et en sombre */
  ${({ $active, theme }) => $active && css22`
      background-color: ${theme.colors.primary.subtle};
      color: ${theme.colors.primary.dark};

      ${OptionDescription} {
        color: inherit;
      }
    `}

  ${({ $disabled }) => $disabled && css22`
      cursor: not-allowed;
      opacity: 0.5;
    `}

  mark {
    background: transparent;
    color: inherit;
    font-weight: ${({ theme }) => theme.typography.weights.bold};
  }
`;
var OptionCheckbox = styled56.span`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  border: 1.5px solid
    ${({ theme, $checked }) => $checked ? theme.colors.primary.base : theme.colors.border.strong};
  border-radius: 0.25rem;
  background-color: ${({ theme, $checked }) => $checked ? theme.colors.primary.base : "transparent"};
  color: ${({ theme }) => theme.colors.white};
`;
var OptionCheck = styled56.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: auto;
  color: ${({ theme }) => theme.colors.primary.base};
`;
var MenuInfo = styled56.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  margin: 0;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[2.5]}`};
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;
var spin2 = keyframes7`
  to { transform: rotate(360deg); }
`;
var Spinner = styled56.span`
  display: inline-flex;
  animation: ${spin2} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.4s;
  }
`;
var VisuallyHidden2 = styled56.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

// src/ui/components/Forms/Autocomplete/AutocompleteMenu.tsx
import { jsx as jsx33, jsxs as jsxs18 } from "react/jsx-runtime";
var AutocompleteMenu = ({
  open,
  listboxId,
  labelledBy,
  ariaLabel,
  items,
  activeIndex,
  optionId,
  query,
  multiple,
  loading,
  showEmpty,
  labels,
  onPick,
  onHover
}) => {
  useEffect4(() => {
    if (!open || activeIndex < 0) return;
    document.getElementById(optionId(activeIndex))?.scrollIntoView?.({ block: "nearest" });
  }, [open, activeIndex, optionId]);
  return /* @__PURE__ */ jsxs18(MenuPanel, { hidden: !open, onMouseDown: (event) => event.preventDefault(), children: [
    /* @__PURE__ */ jsx33(
      Listbox,
      {
        id: listboxId,
        role: "listbox",
        "aria-labelledby": labelledBy,
        "aria-label": labelledBy ? void 0 : ariaLabel,
        "aria-multiselectable": multiple || void 0,
        children: items.map((item, index) => {
          const { option } = item;
          const disabled = Boolean(option.disabled);
          return /* @__PURE__ */ jsxs18(
            OptionRow,
            {
              id: optionId(index),
              role: "option",
              "aria-selected": item.selected,
              "aria-disabled": disabled || void 0,
              $active: index === activeIndex,
              $selected: item.selected,
              $disabled: disabled,
              onMouseMove: () => {
                if (!disabled && index !== activeIndex) onHover(index);
              },
              onClick: () => {
                if (!disabled) onPick(index);
              },
              children: [
                multiple && !item.create && /* @__PURE__ */ jsx33(OptionCheckbox, { $checked: item.selected, "aria-hidden": "true", children: item.selected && /* @__PURE__ */ jsx33(Icon9, { name: "check", size: 12 }) }),
                item.create && /* @__PURE__ */ jsx33(Icon9, { name: "plus", size: 16 }),
                option.color && /* @__PURE__ */ jsx33(ColorDot, { "aria-hidden": "true", style: { backgroundColor: option.color } }),
                /* @__PURE__ */ jsxs18(OptionBody, { children: [
                  /* @__PURE__ */ jsx33("span", { children: item.create ? labels.create(option.label) : highlightMatch(option.label, query).map(
                    (part, partIndex) => part.match ? /* @__PURE__ */ jsx33("mark", { children: part.text }, partIndex) : /* @__PURE__ */ jsx33(Fragment4, { children: part.text }, partIndex)
                  ) }),
                  option.description && /* @__PURE__ */ jsx33(OptionDescription, { children: option.description })
                ] }),
                option.badge && /* @__PURE__ */ jsx33(ItemBadge, { children: option.badge }),
                !multiple && item.selected && /* @__PURE__ */ jsx33(OptionCheck, { "aria-hidden": "true", children: /* @__PURE__ */ jsx33(Icon9, { name: "check", size: 18 }) })
              ]
            },
            item.key
          );
        })
      }
    ),
    loading && /* @__PURE__ */ jsxs18(MenuInfo, { children: [
      /* @__PURE__ */ jsx33(Spinner, { "aria-hidden": "true", children: /* @__PURE__ */ jsx33(Icon9, { name: "loading", size: 16 }) }),
      labels.loading
    ] }),
    !loading && showEmpty && items.length === 0 && /* @__PURE__ */ jsx33(MenuInfo, { children: labels.empty })
  ] });
};

// src/ui/components/Forms/Autocomplete/useRemoteSearch.ts
import { useEffect as useEffect5, useEffectEvent, useRef as useRef2 } from "react";
import { useDebouncedValue } from "core-react";
var useRemoteSearch = (typed, { onSearch, delay, minChars }) => {
  const debounced = useDebouncedValue(typed, delay);
  const lastEmitted = useRef2(typed);
  const enabled = Boolean(onSearch);
  const emit = useEffectEvent((query) => onSearch?.(query));
  useEffect5(() => {
    if (!enabled || debounced === lastEmitted.current) return;
    lastEmitted.current = debounced;
    if (debounced.trim().length >= minChars) emit(debounced);
  }, [enabled, debounced, minChars]);
};

// src/ui/components/Forms/Autocomplete/Autocomplete.tsx
import { jsx as jsx34, jsxs as jsxs19 } from "react/jsx-runtime";
var preventMouseDown = (event) => event.preventDefault();
var Autocomplete = forwardRef((props, forwardedRef) => {
  const {
    options,
    label,
    error,
    hint,
    required,
    id: customId,
    name,
    placeholder,
    disabled = false,
    onSearch,
    searchDelay = 250,
    minChars = 0,
    loading = false,
    filterOptions = filterAutocompleteOptions,
    labels: customLabels,
    $size = "md",
    className,
    style,
    onFocus,
    onBlur
  } = props;
  const labels = { ...DEFAULT_AUTOCOMPLETE_LABELS, ...customLabels };
  const generatedId = useId2();
  const id = customId || generatedId;
  const listboxId = `${id}-listbox`;
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const optionId = useCallback2((index) => `${id}-option-${index}`, [id]);
  const inputRef = useRef3(null);
  const setInputRef = useMemo2(() => mergeRefs(inputRef, forwardedRef), [forwardedRef]);
  const [draft, setDraft] = useState4(null);
  const [typed, setTyped] = useState4("");
  const [open, setOpen] = useState4(false);
  const [activeIndex, setActiveIndex] = useState4(-1);
  const [autoHighlight, setAutoHighlight] = useState4(false);
  const free = props.allowFreeValue === true;
  const selected = props.allowFreeValue === true ? null : props.value;
  const text = props.allowFreeValue === true ? props.value : draft ?? props.value?.label ?? "";
  const query = free ? text : draft ?? "";
  useRemoteSearch(typed, { onSearch, delay: searchDelay, minChars });
  const filtered = useMemo2(
    () => onSearch ? options : filterOptions(options, query),
    [onSearch, options, filterOptions, query]
  );
  const items = filtered.map((option) => ({
    key: option.value,
    option,
    selected: selected?.value === option.value
  }));
  const disabledFlags = items.map((item) => Boolean(item.option.disabled));
  const currentActive = activeIndex >= 0 && activeIndex < items.length ? activeIndex : autoHighlight ? nextEnabledIndex(disabledFlags, -1, 1) : -1;
  const showEmpty = !free && query.trim() !== "";
  const panelOpen = open && !disabled && query.trim() !== "" && (items.length > 0 || loading || showEmpty);
  const commit = (option) => {
    if (props.allowFreeValue === true) props.onChange(option ? option.label : "", option);
    else props.onChange(option);
  };
  const openMenu = (step) => {
    const selectedIndex = items.findIndex((item) => item.selected);
    setOpen(true);
    setAutoHighlight(false);
    setActiveIndex(
      selectedIndex >= 0 ? selectedIndex : step ? nextEnabledIndex(disabledFlags, -1, step) : -1
    );
  };
  const closeMenu = () => {
    setOpen(false);
    setActiveIndex(-1);
    setAutoHighlight(false);
  };
  const pick = (index) => {
    const item = items[index];
    if (!item || item.option.disabled) return;
    setDraft(null);
    commit(item.option);
    closeMenu();
  };
  const settleDraft = () => {
    if (props.allowFreeValue === true || draft === null) return;
    const typedText = draft.trim();
    setDraft(null);
    if (typedText === "") {
      if (props.value) props.onChange(null);
      return;
    }
    const exact = items.find((item) => !item.option.disabled && isSameText(item.option.label, typedText));
    if (exact && exact.option.value !== props.value?.value) props.onChange(exact.option);
  };
  const handleChange = (event) => {
    const next = event.target.value;
    setTyped(next);
    setOpen(true);
    setActiveIndex(-1);
    setAutoHighlight(!free && next.trim() !== "");
    if (props.allowFreeValue === true) props.onChange(next, null);
    else setDraft(next);
  };
  const handleKeyDown = (event) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        if (!panelOpen) {
          openMenu(step);
          return;
        }
        setAutoHighlight(false);
        setActiveIndex(nextEnabledIndex(disabledFlags, currentActive, step));
        return;
      }
      case "Enter":
        if (panelOpen && currentActive >= 0) {
          event.preventDefault();
          pick(currentActive);
        } else if (panelOpen) {
          closeMenu();
        }
        return;
      case "Escape":
        if (panelOpen) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu();
        } else if (props.allowFreeValue === true ? props.value !== "" : draft !== null) {
          event.preventDefault();
          event.stopPropagation();
          if (props.allowFreeValue === true) props.onChange("", null);
          else setDraft(null);
        }
        return;
      case "Tab":
        if (panelOpen) closeMenu();
        return;
    }
  };
  const handleBlur = (event) => {
    closeMenu();
    settleDraft();
    onBlur?.(event);
  };
  const handleControlMouseDown = (event) => {
    if (disabled || event.target !== event.currentTarget) return;
    event.preventDefault();
    inputRef.current?.focus();
  };
  const clear = () => {
    setDraft(null);
    commit(null);
    closeMenu();
    inputRef.current?.focus();
  };
  const status = panelOpen ? loading ? labels.loading : labels.results(items.length) : "";
  const hiddenValue = props.allowFreeValue === true ? "" : props.value?.value ?? "";
  return /* @__PURE__ */ jsxs19(FieldWrapper, { className, style, children: [
    label && /* @__PURE__ */ jsx34(Label, { id: labelId, htmlFor: id, $required: required, children: label }),
    /* @__PURE__ */ jsxs19(Anchor, { children: [
      /* @__PURE__ */ jsxs19(
        Control,
        {
          $size,
          $invalid: Boolean(error),
          $disabled: disabled,
          onMouseDown: handleControlMouseDown,
          children: [
            /* @__PURE__ */ jsx34(
              ControlInput,
              {
                ref: setInputRef,
                id,
                type: "text",
                name: free ? name : void 0,
                value: text,
                placeholder,
                disabled,
                required: free ? required : void 0,
                "aria-required": required || void 0,
                role: "combobox",
                "aria-autocomplete": "list",
                "aria-expanded": panelOpen,
                "aria-controls": listboxId,
                "aria-activedescendant": panelOpen && currentActive >= 0 ? optionId(currentActive) : void 0,
                "aria-invalid": error ? true : void 0,
                "aria-describedby": error || hint ? helperId : void 0,
                "aria-label": label ? void 0 : props["aria-label"],
                autoComplete: "off",
                spellCheck: false,
                onChange: handleChange,
                onKeyDown: handleKeyDown,
                onFocus,
                onBlur: handleBlur
              }
            ),
            !disabled && text !== "" && /* @__PURE__ */ jsx34(
              ControlButton,
              {
                type: "button",
                tabIndex: -1,
                "aria-label": labels.clear,
                onMouseDown: preventMouseDown,
                onClick: clear,
                children: /* @__PURE__ */ jsx34(Icon10, { name: "close", size: 16 })
              }
            )
          ]
        }
      ),
      !free && name && /* @__PURE__ */ jsx34("input", { type: "hidden", name, value: hiddenValue }),
      /* @__PURE__ */ jsx34(
        AutocompleteMenu,
        {
          open: panelOpen,
          listboxId,
          labelledBy: label ? labelId : void 0,
          ariaLabel: props["aria-label"],
          items,
          activeIndex: currentActive,
          optionId,
          query,
          multiple: false,
          loading,
          showEmpty,
          labels,
          onPick: pick,
          onHover: (index) => {
            setAutoHighlight(false);
            setActiveIndex(index);
          }
        }
      )
    ] }),
    error ? /* @__PURE__ */ jsx34(HelperText, { id: helperId, $state: "invalid", children: error }) : hint && /* @__PURE__ */ jsx34(HelperText, { id: helperId, children: hint }),
    /* @__PURE__ */ jsx34(VisuallyHidden2, { role: "status", "aria-live": "polite", children: status })
  ] });
});
Autocomplete.displayName = "Autocomplete";

// src/ui/components/Forms/Autocomplete/MultiAutocomplete.tsx
import { forwardRef as forwardRef2, useCallback as useCallback3, useEffect as useEffect6, useId as useId3, useMemo as useMemo3, useRef as useRef4, useState as useState5 } from "react";
import { mergeRefs as mergeRefs2 } from "core-react";
import { Icon as Icon11 } from "core-react/icons";
import { jsx as jsx35, jsxs as jsxs20 } from "react/jsx-runtime";
var DEFAULT_SEPARATORS = ["Enter", ","];
var defaultCreateOption = (text) => ({ value: text, label: text });
var MultiAutocomplete = forwardRef2(
  ({
    options,
    value,
    onChange,
    allowFreeValue = false,
    createOption = defaultCreateOption,
    validateFreeValue,
    separators = DEFAULT_SEPARATORS,
    label,
    error,
    hint,
    required,
    id: customId,
    name,
    placeholder,
    disabled = false,
    onSearch,
    searchDelay = 250,
    minChars = 0,
    loading = false,
    filterOptions = filterAutocompleteOptions,
    labels: customLabels,
    $size = "md",
    className,
    style,
    onFocus,
    onBlur,
    "aria-label": ariaLabel
  }, forwardedRef) => {
    const labels = { ...DEFAULT_AUTOCOMPLETE_LABELS, ...customLabels };
    const generatedId = useId3();
    const id = customId || generatedId;
    const listboxId = `${id}-listbox`;
    const labelId = `${id}-label`;
    const helperId = `${id}-helper`;
    const optionId = useCallback3((index) => `${id}-option-${index}`, [id]);
    const inputRef = useRef4(null);
    const setInputRef = useMemo3(() => mergeRefs2(inputRef, forwardedRef), [forwardedRef]);
    const chipRefs = useRef4([]);
    const pendingFocus = useRef4(null);
    const [query, setQuery] = useState5("");
    const [typed, setTyped] = useState5("");
    const [open, setOpen] = useState5(false);
    const [activeIndex, setActiveIndex] = useState5(-1);
    const [autoHighlight, setAutoHighlight] = useState5(false);
    const [freeError, setFreeError] = useState5(null);
    const [announcement, setAnnouncement] = useState5("");
    useRemoteSearch(typed, { onSearch, delay: searchDelay, minChars });
    useEffect6(() => {
      const target = pendingFocus.current;
      if (target === null) return;
      pendingFocus.current = null;
      const chip = typeof target === "number" ? chipRefs.current[target] : null;
      (chip ?? inputRef.current)?.focus();
    }, [value]);
    const isSelected = (option) => value.some((item) => item.value === option.value);
    const filtered = useMemo3(
      () => onSearch ? options : filterOptions(options, query),
      [onSearch, options, filterOptions, query]
    );
    const trimmed = query.trim();
    const freeCandidate = allowFreeValue && trimmed !== "" && !validateFreeValue?.(trimmed) && !filtered.some((option) => isSameText(option.label, trimmed)) && !value.some((item) => isSameText(item.label, trimmed));
    const items = filtered.map((option) => ({
      key: option.value,
      option,
      selected: isSelected(option)
    }));
    if (freeCandidate) {
      items.push({
        key: "__create__",
        option: { value: trimmed, label: trimmed },
        selected: false,
        create: true
      });
    }
    const disabledFlags = items.map((item) => Boolean(item.option.disabled));
    const currentActive = activeIndex >= 0 && activeIndex < items.length ? activeIndex : autoHighlight ? nextEnabledIndex(disabledFlags, -1, 1) : -1;
    const showEmpty = trimmed !== "";
    const panelOpen = open && !disabled && trimmed !== "" && (items.length > 0 || loading || showEmpty);
    const resetQuery = () => {
      setQuery("");
      setActiveIndex(-1);
      setAutoHighlight(false);
    };
    const openMenu = (step) => {
      setOpen(true);
      setAutoHighlight(false);
      setActiveIndex(step ? nextEnabledIndex(disabledFlags, -1, step) : -1);
    };
    const closeMenu = () => {
      setOpen(false);
      setActiveIndex(-1);
      setAutoHighlight(false);
    };
    const removeAt = (index, focus) => {
      const removed = value[index];
      if (!removed) return;
      pendingFocus.current = focus;
      setAnnouncement(labels.removed(removed.label));
      onChange(value.filter((_, itemIndex) => itemIndex !== index));
    };
    const toggle = (option, clearQuery) => {
      if (isSelected(option)) {
        setAnnouncement(labels.removed(option.label));
        onChange(value.filter((item) => item.value !== option.value));
      } else {
        setAnnouncement("");
        onChange([...value, option]);
      }
      if (clearQuery) resetQuery();
    };
    const addFreeValues = (texts) => {
      const next = [...value];
      let rejected = null;
      let duplicate = null;
      for (const text of texts) {
        const message = validateFreeValue?.(text) ?? null;
        if (message) {
          rejected ??= { text, message };
          continue;
        }
        const existing = next.find((item) => isSameText(item.label, text) || item.value === text);
        if (existing) {
          duplicate = existing.label;
          continue;
        }
        next.push(options.find((option) => isSameText(option.label, text)) ?? createOption(text));
      }
      if (next.length !== value.length) onChange(next);
      setAnnouncement(duplicate ? labels.duplicate(duplicate) : "");
      if (rejected) {
        setQuery(rejected.text);
        setFreeError(rejected.message);
        return false;
      }
      setFreeError(null);
      resetQuery();
      return true;
    };
    const pick = (index, clearQuery = true) => {
      const item = items[index];
      if (!item || item.option.disabled) return;
      if (item.create) addFreeValues([item.option.label]);
      else toggle(item.option, clearQuery);
    };
    const handleChange = (event) => {
      const next = event.target.value;
      setQuery(next);
      setTyped(next);
      setFreeError(null);
      setAnnouncement("");
      setOpen(true);
      setActiveIndex(-1);
      setAutoHighlight(next.trim() !== "");
    };
    const handlePaste = (event) => {
      if (!allowFreeValue) return;
      const parts = splitFreeValues(event.clipboardData.getData("text"), separators);
      if (parts.length < 2) return;
      event.preventDefault();
      addFreeValues(parts);
    };
    const handleKeyDown = (event) => {
      const input = event.currentTarget;
      if (allowFreeValue && separators.includes(event.key) && !(event.key === "Enter" && currentActive >= 0)) {
        if (trimmed !== "") {
          event.preventDefault();
          addFreeValues([trimmed]);
          return;
        }
        if (event.key !== "Enter") {
          event.preventDefault();
          return;
        }
      }
      switch (event.key) {
        case "ArrowDown":
        case "ArrowUp": {
          event.preventDefault();
          const step = event.key === "ArrowDown" ? 1 : -1;
          if (!panelOpen) {
            openMenu(step);
            return;
          }
          setAutoHighlight(false);
          setActiveIndex(nextEnabledIndex(disabledFlags, currentActive, step));
          return;
        }
        case "Enter":
          if (panelOpen && currentActive >= 0) {
            event.preventDefault();
            pick(currentActive);
          } else if (trimmed !== "") {
            event.preventDefault();
          }
          return;
        case "Backspace":
          if (query === "" && value.length > 0) {
            event.preventDefault();
            removeAt(value.length - 1, "input");
          }
          return;
        case "ArrowLeft":
          if (input.selectionStart === 0 && input.selectionEnd === 0 && value.length > 0) {
            event.preventDefault();
            closeMenu();
            chipRefs.current[value.length - 1]?.focus();
          }
          return;
        case "Escape":
          if (panelOpen) {
            event.preventDefault();
            event.stopPropagation();
            closeMenu();
          } else if (query !== "") {
            event.preventDefault();
            event.stopPropagation();
            resetQuery();
            setFreeError(null);
          }
          return;
        case "Tab":
          if (panelOpen) closeMenu();
          return;
      }
    };
    const handleChipKeyDown = (event, index) => {
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          chipRefs.current[Math.max(0, index - 1)]?.focus();
          return;
        case "ArrowRight":
          event.preventDefault();
          (chipRefs.current[index + 1] ?? inputRef.current)?.focus();
          return;
        case "Backspace":
        case "Delete":
          event.preventDefault();
          removeAt(index, index > 0 ? index - 1 : value.length > 1 ? 0 : "input");
          return;
        case "Escape":
          event.preventDefault();
          inputRef.current?.focus();
          return;
      }
    };
    const handleControlMouseDown = (event) => {
      if (disabled) return;
      const target = event.target;
      if (target.closest("button, input")) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    const shownError = error ?? freeError;
    const status = announcement || (panelOpen ? loading ? labels.loading : labels.results(items.length) : "");
    return /* @__PURE__ */ jsxs20(FieldWrapper, { className, style, children: [
      label && /* @__PURE__ */ jsx35(Label, { id: labelId, htmlFor: id, $required: required, children: label }),
      /* @__PURE__ */ jsxs20(Anchor, { children: [
        /* @__PURE__ */ jsxs20(
          Control,
          {
            $size,
            $invalid: Boolean(shownError),
            $disabled: disabled,
            onMouseDown: handleControlMouseDown,
            children: [
              value.map((item, index) => /* @__PURE__ */ jsxs20(Chip, { title: item.description, children: [
                item.color && /* @__PURE__ */ jsx35(ColorDot, { "aria-hidden": "true", style: { backgroundColor: item.color } }),
                /* @__PURE__ */ jsx35(ChipLabel, { children: item.label }),
                item.badge && /* @__PURE__ */ jsx35(ItemBadge, { children: item.badge }),
                !disabled && /* @__PURE__ */ jsx35(
                  ChipRemove,
                  {
                    ref: (node) => {
                      chipRefs.current[index] = node;
                    },
                    type: "button",
                    tabIndex: -1,
                    "aria-label": labels.remove(item.label),
                    onClick: () => removeAt(index, "input"),
                    onKeyDown: (event) => handleChipKeyDown(event, index),
                    children: /* @__PURE__ */ jsx35(Icon11, { name: "close", size: 14 })
                  }
                )
              ] }, item.value)),
              /* @__PURE__ */ jsx35(
                ControlInput,
                {
                  ref: setInputRef,
                  id,
                  type: "text",
                  value: query,
                  placeholder: value.length === 0 ? placeholder : void 0,
                  disabled,
                  "aria-required": required || void 0,
                  role: "combobox",
                  "aria-autocomplete": "list",
                  "aria-expanded": panelOpen,
                  "aria-controls": listboxId,
                  "aria-activedescendant": panelOpen && currentActive >= 0 ? optionId(currentActive) : void 0,
                  "aria-invalid": shownError ? true : void 0,
                  "aria-describedby": shownError || hint ? helperId : void 0,
                  "aria-label": label ? void 0 : ariaLabel,
                  autoComplete: "off",
                  spellCheck: false,
                  onChange: handleChange,
                  onKeyDown: handleKeyDown,
                  onPaste: handlePaste,
                  onFocus,
                  onBlur: (event) => {
                    closeMenu();
                    onBlur?.(event);
                  }
                }
              )
            ]
          }
        ),
        name && value.map((item) => /* @__PURE__ */ jsx35("input", { type: "hidden", name, value: item.value }, item.value)),
        /* @__PURE__ */ jsx35(
          AutocompleteMenu,
          {
            open: panelOpen,
            listboxId,
            labelledBy: label ? labelId : void 0,
            ariaLabel,
            items,
            activeIndex: currentActive,
            optionId,
            query,
            multiple: true,
            loading,
            showEmpty,
            labels,
            onPick: (index) => pick(index, false),
            onHover: (index) => {
              setAutoHighlight(false);
              setActiveIndex(index);
            }
          }
        )
      ] }),
      shownError ? /* @__PURE__ */ jsx35(HelperText, { id: helperId, $state: "invalid", children: shownError }) : hint && /* @__PURE__ */ jsx35(HelperText, { id: helperId, children: hint }),
      /* @__PURE__ */ jsx35(VisuallyHidden2, { role: "status", "aria-live": "polite", children: status })
    ] });
  }
);
MultiAutocomplete.displayName = "MultiAutocomplete";

// src/ui/components/Forms/Checkbox.tsx
import { styled as styled57 } from "styled-components";
var Checkbox = styled57.input.attrs({ type: "checkbox" })`
  appearance: none;
  width: 1.125rem;
  height: 1.125rem;
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.sm};
  background-color: ${({ theme }) => theme.colors.background.surface};
  display: inline-grid;
  place-content: center;
  margin: 0;
  cursor: pointer;
  vertical-align: middle;

  &::before {
    content: '';
    width: 0.65rem;
    height: 0.65rem;
    transform: scale(0);
    transition: transform 120ms ease-in-out;
    background-color: ${({ theme }) => theme.colors.white};
    clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
  }

  &:checked {
    background-color: ${({ theme }) => theme.colors.primary.base};
    border-color: ${({ theme }) => theme.colors.primary.base};
    &::before {
      transform: scale(1);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary.base};
    outline-offset: 2px;
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    border-color: ${({ theme }) => theme.colors.border.default};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

// src/ui/components/Forms/Fields/CheckField.tsx
import { forwardRef as forwardRef3, useId as useId4 } from "react";
import { styled as styled59 } from "styled-components";

// src/ui/components/Forms/Radio.tsx
import { styled as styled58 } from "styled-components";
var Radio = styled58.input.attrs({ type: "radio" })`
  appearance: none;
  width: 1.125rem;
  height: 1.125rem;
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ theme }) => theme.colors.background.surface};
  display: inline-grid;
  place-content: center;
  margin: 0;
  cursor: pointer;
  vertical-align: middle;

  &::before {
    content: '';
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    transform: scale(0);
    transition: transform 120ms ease-in-out;
    background-color: ${({ theme }) => theme.colors.white};
  }

  &:checked {
    background-color: ${({ theme }) => theme.colors.primary.base};
    border-color: ${({ theme }) => theme.colors.primary.base};
    &::before {
      transform: scale(1);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary.base};
    outline-offset: 2px;
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

// src/ui/components/Forms/Fields/CheckField.tsx
import { jsx as jsx36, jsxs as jsxs21 } from "react/jsx-runtime";
var LabelContainer = styled59.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  cursor: pointer;
  user-select: none;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.body};
`;
var FieldWrapper2 = styled59.div`
  margin-bottom: ${({ theme }) => theme.spacing[2]};
`;
var CheckField = forwardRef3(
  ({ label, type = "checkbox", error, id: customId, ...inputProps }, ref) => {
    const generatedId = useId4();
    const id = customId || generatedId;
    const InputComponent = type === "radio" ? Radio : Checkbox;
    return /* @__PURE__ */ jsxs21(FieldWrapper2, { children: [
      /* @__PURE__ */ jsxs21(LabelContainer, { htmlFor: id, children: [
        /* @__PURE__ */ jsx36(InputComponent, { ref, id, ...inputProps }),
        label && /* @__PURE__ */ jsx36("span", { children: label })
      ] }),
      error && /* @__PURE__ */ jsx36(HelperText, { $state: "invalid", children: error })
    ] });
  }
);
CheckField.displayName = "CheckField";

// src/ui/components/Forms/Fields/ChoiceField.tsx
import { forwardRef as forwardRef4, useId as useId5 } from "react";
import { styled as styled61 } from "styled-components";

// src/ui/components/Forms/Select.tsx
import { styled as styled60 } from "styled-components";
var Select = styled60.select`
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  padding-right: ${({ theme }) => theme.spacing[6]};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-family: inherit;
  color: ${({ theme }) => theme.colors.text.body};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid
    ${({ $validationState, theme }) => {
  if ($validationState === "invalid") return theme.colors.danger.base;
  if ($validationState === "valid") return theme.colors.success.base;
  return theme.colors.border.default;
}};
  border-radius: ${({ theme }) => theme.radii.base};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.base};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.borders.focusRing.color};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

// src/ui/components/Forms/Fields/ChoiceField.tsx
import { jsx as jsx37, jsxs as jsxs22 } from "react/jsx-runtime";
var FieldWrapper3 = styled61.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var ChoiceField = forwardRef4(
  ({ label, error, hint, required, id: customId, children, ...selectProps }, ref) => {
    const generatedId = useId5();
    const id = customId || generatedId;
    const validationState = error ? "invalid" : selectProps.$validationState;
    return /* @__PURE__ */ jsxs22(FieldWrapper3, { children: [
      label && /* @__PURE__ */ jsx37(Label, { htmlFor: id, $required: required, children: label }),
      /* @__PURE__ */ jsx37(Select, { ref, id, required, $validationState: validationState, ...selectProps, children }),
      error && /* @__PURE__ */ jsx37(HelperText, { $state: "invalid", children: error }),
      !error && hint && /* @__PURE__ */ jsx37(HelperText, { children: hint })
    ] });
  }
);
ChoiceField.displayName = "ChoiceField";

// src/ui/components/Forms/Fields/SliderField.tsx
import { forwardRef as forwardRef6, useId as useId7 } from "react";
import { styled as styled63 } from "styled-components";

// src/ui/components/Forms/Slider/Slider.tsx
import { forwardRef as forwardRef5, useId as useId6 } from "react";
import { css as css23, styled as styled62 } from "styled-components";
import { jsx as jsx38, jsxs as jsxs23 } from "react/jsx-runtime";
var sliderMidpoint = (min, max, step) => {
  const steps = Math.round((max - min) / 2 / step);
  return Number((min + steps * step).toFixed(10));
};
var sliderPercent = (value, min, max) => max === min ? 0 : Math.min(100, Math.max(0, (value - min) / (max - min) * 100));
var Slider = forwardRef5(
  ({
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    minLabel,
    maxLabel,
    showValue = false,
    formatValue = String,
    emptyText = "D\xE9placez le curseur",
    disabled,
    id: customId,
    "aria-describedby": describedBy,
    $validationState,
    ...rest
  }, ref) => {
    const generatedId = useId6();
    const id = customId || generatedId;
    const endsId = `${id}-ends`;
    const empty = value === null;
    const position = empty ? sliderMidpoint(min, max, step) : value;
    const text = empty ? emptyText : formatValue(value);
    const commitIfEmpty = (raw) => {
      if (empty) onChange(Number(raw));
    };
    return /* @__PURE__ */ jsxs23(Wrapper2, { children: [
      showValue && /* @__PURE__ */ jsx38(Value, { "aria-hidden": "true", $empty: empty, children: text }),
      /* @__PURE__ */ jsx38(
        Range,
        {
          ref,
          id,
          type: "range",
          min,
          max,
          step,
          value: position,
          disabled,
          "aria-valuetext": text,
          "aria-describedby": [minLabel || maxLabel ? endsId : null, describedBy].filter(Boolean).join(" ") || void 0,
          "aria-invalid": $validationState === "invalid" || void 0,
          style: { "--slider-percent": `${sliderPercent(position, min, max)}%` },
          $empty: empty,
          $validationState,
          onChange: (event) => onChange(Number(event.target.value)),
          onPointerUp: (event) => commitIfEmpty(event.currentTarget.value),
          onKeyDown: (event) => {
            if (event.key === " " || event.key === "Enter") commitIfEmpty(event.currentTarget.value);
          },
          ...rest
        }
      ),
      (minLabel || maxLabel) && /* @__PURE__ */ jsxs23(Ends, { id: endsId, children: [
        /* @__PURE__ */ jsx38("span", { children: minLabel }),
        " ",
        /* @__PURE__ */ jsx38("span", { children: maxLabel })
      ] })
    ] });
  }
);
Slider.displayName = "Slider";
var Wrapper2 = styled62.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2]};
  width: 100%;
`;
var Value = styled62.output`
  font-size: ${({ $empty, theme }) => $empty ? theme.typography.sizes.base : theme.typography.sizes["3xl"]};
  font-weight: ${({ $empty, theme }) => $empty ? theme.typography.weights.regular : theme.typography.weights.bold};
  font-variant-numeric: tabular-nums;
  line-height: ${({ theme }) => theme.typography.lineHeights.tight};
  color: ${({ $empty, theme }) => $empty ? theme.colors.text.muted : theme.colors.text.heading};
`;
var trackHeight = "0.5rem";
var thumbSize = "1.5rem";
var thumb = css23`
  width: ${thumbSize};
  height: ${thumbSize};
  border: 2px solid
    ${({ $empty, theme }) => $empty ? theme.colors.border.strong : theme.colors.primary.base};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  cursor: grab;
  transition:
    transform 0.15s ease,
    border-color 0.15s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
var Range = styled62.input`
  --slider-fill: ${({ $empty, $validationState, theme }) => $empty ? "transparent" : $validationState === "invalid" ? theme.colors.danger.base : theme.colors.primary.base};
  --slider-track: ${({ $validationState, theme }) => $validationState === "invalid" ? theme.colors.danger.subtle : theme.colors.background.surfaceActive};

  appearance: none;
  width: 100%;
  /* Zone tactile de 44px, piste fine centrée */
  height: 2.75rem;
  margin: 0;
  background: transparent;
  cursor: pointer;

  &::-webkit-slider-runnable-track {
    height: ${trackHeight};
    border-radius: ${({ theme }) => theme.radii.pill};
    background: linear-gradient(
      to right,
      var(--slider-fill) var(--slider-percent),
      var(--slider-track) var(--slider-percent)
    );
  }

  &::-webkit-slider-thumb {
    appearance: none;
    margin-top: calc((${trackHeight} - ${thumbSize}) / 2);
    ${thumb}
  }

  &::-moz-range-track {
    height: ${trackHeight};
    border-radius: ${({ theme }) => theme.radii.pill};
    background: var(--slider-track);
  }

  &::-moz-range-progress {
    height: ${trackHeight};
    border-radius: ${({ theme }) => theme.radii.pill};
    background: var(--slider-fill);
  }

  &::-moz-range-thumb {
    ${thumb}
  }

  &:active::-webkit-slider-thumb {
    cursor: grabbing;
    transform: scale(1.1);
  }

  &:active::-moz-range-thumb {
    cursor: grabbing;
    transform: scale(1.1);
  }

  /* Anneau de focus porté par le curseur */
  &:focus-visible {
    outline: none;
  }

  &:focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 ${({ theme }) => theme.borders.focusRing.width}
      ${({ theme }) => theme.borders.focusRing.color};
  }

  &:focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 ${({ theme }) => theme.borders.focusRing.width}
      ${({ theme }) => theme.borders.focusRing.color};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
var Ends = styled62.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing[3]};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};

  span:last-child {
    text-align: right;
  }
`;

// src/ui/components/Forms/Fields/SliderField.tsx
import { jsx as jsx39, jsxs as jsxs24 } from "react/jsx-runtime";
var FieldWrapper4 = styled63.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var SliderField = forwardRef6(
  ({ label, error, hint, required, id: customId, ...sliderProps }, ref) => {
    const generatedId = useId7();
    const id = customId || generatedId;
    const helperId = `${id}-helper`;
    const validationState = error ? "invalid" : sliderProps.$validationState;
    return /* @__PURE__ */ jsxs24(FieldWrapper4, { children: [
      label && /* @__PURE__ */ jsx39(Label, { htmlFor: id, $required: required, children: label }),
      /* @__PURE__ */ jsx39(
        Slider,
        {
          ref,
          id,
          required,
          "aria-describedby": error || hint ? helperId : void 0,
          ...sliderProps,
          $validationState: validationState
        }
      ),
      error && /* @__PURE__ */ jsx39(HelperText, { id: helperId, $state: "invalid", children: error }),
      !error && hint && /* @__PURE__ */ jsx39(HelperText, { id: helperId, children: hint })
    ] });
  }
);
SliderField.displayName = "SliderField";

// src/ui/components/Forms/Fields/TextareaField.tsx
import { forwardRef as forwardRef7, useId as useId8 } from "react";
import { styled as styled65 } from "styled-components";

// src/ui/components/Forms/Textarea.tsx
import { styled as styled64 } from "styled-components";
var Textarea = styled64.textarea`
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-family: inherit;
  color: ${({ theme }) => theme.colors.text.body};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid
    ${({ $validationState, theme }) => {
  if ($validationState === "invalid") return theme.colors.danger.base;
  if ($validationState === "valid") return theme.colors.success.base;
  return theme.colors.border.default;
}};
  border-radius: ${({ theme }) => theme.radii.base};
  resize: vertical;
  min-height: 80px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus {
    outline: none;
    border-color: ${({ $validationState, theme }) => {
  if ($validationState === "invalid") return theme.colors.danger.base;
  if ($validationState === "valid") return theme.colors.success.base;
  return theme.colors.primary.base;
}};
    box-shadow: 0 0 0 3px
      ${({ $validationState, theme }) => {
  if ($validationState === "invalid")
    return `color-mix(in srgb, ${theme.colors.danger.base} 20%, transparent)`;
  if ($validationState === "valid")
    return `color-mix(in srgb, ${theme.colors.success.base} 20%, transparent)`;
  return theme.borders.focusRing.color;
}};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

// src/ui/components/Forms/Fields/TextareaField.tsx
import { jsx as jsx40, jsxs as jsxs25 } from "react/jsx-runtime";
var FieldWrapper5 = styled65.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var TextareaField = forwardRef7(
  ({ label, error, hint, required, id: customId, rows = 3, ...textareaProps }, ref) => {
    const generatedId = useId8();
    const id = customId || generatedId;
    const validationState = error ? "invalid" : textareaProps.$validationState;
    return /* @__PURE__ */ jsxs25(FieldWrapper5, { children: [
      label && /* @__PURE__ */ jsx40(Label, { htmlFor: id, $required: required, children: label }),
      /* @__PURE__ */ jsx40(
        Textarea,
        {
          ref,
          id,
          rows,
          required,
          $validationState: validationState,
          ...textareaProps
        }
      ),
      error && /* @__PURE__ */ jsx40(HelperText, { $state: "invalid", children: error }),
      !error && hint && /* @__PURE__ */ jsx40(HelperText, { children: hint })
    ] });
  }
);
TextareaField.displayName = "TextareaField";

// src/ui/components/Forms/Fields/TextField.tsx
import { forwardRef as forwardRef8, useId as useId9 } from "react";
import { styled as styled67 } from "styled-components";

// src/ui/components/Forms/Input.tsx
import { styled as styled66 } from "styled-components";
var Input = styled66.input`
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-family: inherit;
  color: ${({ theme }) => theme.colors.text.body};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid
    ${({ $validationState, theme }) => {
  if ($validationState === "invalid") return theme.colors.danger.base;
  if ($validationState === "valid") return theme.colors.success.base;
  return theme.colors.border.default;
}};
  border-radius: ${({ theme }) => theme.radii.base};
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
  }

  &:focus {
    outline: none;
    border-color: ${({ $validationState, theme }) => {
  if ($validationState === "invalid") return theme.colors.danger.base;
  if ($validationState === "valid") return theme.colors.success.base;
  return theme.colors.primary.base;
}};
    box-shadow: ${({ $validationState, theme }) => {
  if ($validationState === "invalid")
    return `0 0 0 3px color-mix(in srgb, ${theme.colors.danger.base} 20%, transparent)`;
  if ($validationState === "valid")
    return `0 0 0 3px color-mix(in srgb, ${theme.colors.success.base} 20%, transparent)`;
  return theme.shadows.focusRing;
}};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

// src/ui/components/Forms/Fields/TextField.tsx
import { jsx as jsx41, jsxs as jsxs26 } from "react/jsx-runtime";
var FieldWrapper6 = styled67.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var TextField = forwardRef8(
  ({ label, error, hint, required, id: customId, ...inputProps }, ref) => {
    const generatedId = useId9();
    const id = customId || generatedId;
    const validationState = error ? "invalid" : inputProps.$validationState;
    return /* @__PURE__ */ jsxs26(FieldWrapper6, { children: [
      label && /* @__PURE__ */ jsx41(Label, { htmlFor: id, $required: required, children: label }),
      /* @__PURE__ */ jsx41(Input, { ref, id, required, $validationState: validationState, ...inputProps }),
      error && /* @__PURE__ */ jsx41(HelperText, { $state: "invalid", children: error }),
      !error && hint && /* @__PURE__ */ jsx41(HelperText, { children: hint })
    ] });
  }
);
TextField.displayName = "TextField";

// src/ui/components/Forms/Fields/ToggleField.tsx
import { forwardRef as forwardRef9, useId as useId10 } from "react";
import { styled as styled69 } from "styled-components";

// src/ui/components/Forms/Toggle.tsx
import { styled as styled68 } from "styled-components";
var Toggle = styled68.input.attrs((props) => ({
  type: props.type || "checkbox"
}))`
  appearance: none;
  position: relative;
  width: 2.5rem;
  height: 1.35rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  background-color: ${({ theme }) => theme.colors.border.default};
  outline: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  vertical-align: middle;
  margin: 0;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: calc(1.35rem - 4px);
    height: calc(1.35rem - 4px);
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.white};
    box-shadow: ${({ theme }) => theme.shadows.sm};
    transition: transform 0.2s ease;
  }

  &:checked {
    background-color: ${({ theme }) => theme.colors.primary.base};

    &::after {
      transform: translateX(1.15rem);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary.base};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// src/ui/components/Forms/Fields/ToggleField.tsx
import { jsx as jsx42, jsxs as jsxs27 } from "react/jsx-runtime";
var LabelContainer2 = styled69.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  cursor: pointer;
  user-select: none;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.body};
`;
var FieldWrapper7 = styled69.div`
  margin-bottom: ${({ theme }) => theme.spacing[2]};
`;
var ToggleField = forwardRef9(
  ({ label, error, id: customId, ...toggleProps }, ref) => {
    const generatedId = useId10();
    const id = customId || generatedId;
    return /* @__PURE__ */ jsxs27(FieldWrapper7, { children: [
      /* @__PURE__ */ jsxs27(LabelContainer2, { htmlFor: id, children: [
        /* @__PURE__ */ jsx42(Toggle, { ref, id, ...toggleProps }),
        label && /* @__PURE__ */ jsx42("span", { children: label })
      ] }),
      error && /* @__PURE__ */ jsx42(HelperText, { $state: "invalid", children: error })
    ] });
  }
);
ToggleField.displayName = "ToggleField";

// src/ui/components/Forms/FileDropzone/FileDropzone.tsx
import { Icon as Icon12 } from "core-react/icons";
import { useRef as useRef5, useState as useState6 } from "react";
import { styled as styled70, css as css24 } from "styled-components";
import { jsx as jsx43, jsxs as jsxs28 } from "react/jsx-runtime";
var DropArea = styled70.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => theme.spacing[6]};
  border: 2px dashed
    ${({ $isDragging, $hasError, theme }) => {
  if ($hasError) return theme.colors.danger.base;
  if ($isDragging) return theme.colors.primary.base;
  return theme.colors.border.default;
}};
  border-radius: ${({ theme }) => theme.radii.lg};
  background-color: ${({ $isDragging, theme }) => $isDragging ? theme.colors.primary.subtle : theme.colors.background.surface};
  text-align: center;
  cursor: ${({ $disabled }) => $disabled ? "not-allowed" : "pointer"};
  transition: all 0.15s ease;

  ${({ $disabled, theme }) => !$disabled && css24`
      &:hover {
        border-color: ${theme.colors.primary.base};
        background-color: ${theme.colors.background.surfaceHover};
      }
    `}

  ${({ $disabled }) => $disabled && css24`
      opacity: 0.6;
    `}
`;
var HiddenInput = styled70.input`
  display: none;
`;
var MainText = styled70.span`
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text.heading};
`;
var SubText = styled70.span`
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  color: ${({ theme }) => theme.colors.text.muted};
`;
var FileDropzone = ({
  label,
  accept = "image/*,video/*",
  multiple = false,
  maxSizeMb = 10,
  disabled = false,
  error,
  hint,
  onFilesSelected,
  ...rest
}) => {
  const [isDragging, setIsDragging] = useState6(false);
  const [localError, setLocalError] = useState6(null);
  const inputRef = useRef5(null);
  const handleFiles = (fileList) => {
    if (!fileList || disabled) return;
    setLocalError(null);
    const validFiles = [];
    const maxBytes = maxSizeMb * 1024 * 1024;
    Array.from(fileList).forEach((file) => {
      if (file.size > maxBytes) {
        setLocalError(`Le fichier "${file.name}" d\xE9passe la limite de ${maxSizeMb} Mo.`);
      } else {
        validFiles.push(file);
      }
    });
    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }
  };
  const displayedError = error || localError;
  return /* @__PURE__ */ jsxs28("div", { ...rest, children: [
    label && /* @__PURE__ */ jsx43(Label, { children: label }),
    /* @__PURE__ */ jsxs28(
      DropArea,
      {
        $isDragging: isDragging,
        $hasError: Boolean(displayedError),
        $disabled: disabled,
        onClick: () => !disabled && inputRef.current?.click(),
        onDragOver: (e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        },
        onDragLeave: () => setIsDragging(false),
        onDrop: (e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        },
        children: [
          /* @__PURE__ */ jsx43(
            HiddenInput,
            {
              ref: inputRef,
              type: "file",
              accept,
              multiple,
              disabled,
              onClick: (e) => e.stopPropagation(),
              onChange: (e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }
            }
          ),
          /* @__PURE__ */ jsx43(Icon12, { name: "cloud-upload-outline", size: 32 }),
          /* @__PURE__ */ jsx43(MainText, { children: "Glissez-d\xE9posez vos fichiers ici ou cliquez pour parcourir" }),
          /* @__PURE__ */ jsxs28(SubText, { children: [
            "Taille maximale : ",
            maxSizeMb,
            " Mo"
          ] })
        ]
      }
    ),
    displayedError && /* @__PURE__ */ jsx43(HelperText, { $state: "invalid", children: displayedError }),
    !displayedError && hint && /* @__PURE__ */ jsx43(HelperText, { children: hint })
  ] });
};

// src/ui/components/Forms/InputGroup/InputGroup.tsx
import "react";
import { styled as styled71 } from "styled-components";
import { jsx as jsx44, jsxs as jsxs29 } from "react/jsx-runtime";
var GroupWrapper = styled71.div`
  display: flex;
  align-items: stretch;
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.base};
  background-color: ${({ theme }) => theme.colors.background.surface};
  overflow: hidden;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary.base};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.borders.focusRing.color};
  }

  & > ${Input} {
    border: none;
    border-radius: 0;
    &:focus {
      box-shadow: none;
    }
  }
`;
var InputAddon = styled71.span`
  display: inline-flex;
  align-items: center;
  padding: 0 ${({ theme }) => theme.spacing[3]};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  white-space: nowrap;
  user-select: none;
`;
var InputGroup = ({ leftAddon, rightAddon, children, ...rest }) => {
  return /* @__PURE__ */ jsxs29(GroupWrapper, { ...rest, children: [
    leftAddon && /* @__PURE__ */ jsx44(InputAddon, { children: leftAddon }),
    children,
    rightAddon && /* @__PURE__ */ jsx44(InputAddon, { children: rightAddon })
  ] });
};

// src/ui/components/Forms/MarkdownEditor/MarkdownEditor.tsx
import { useMarkdownEditor } from "core-react";
import { Fragment as Fragment5, useId as useId11 } from "react";
import { styled as styled72 } from "styled-components";
import { Icon as Icon13 } from "core-react/icons";
import { jsx as jsx45, jsxs as jsxs30 } from "react/jsx-runtime";
var Field = styled72.div`
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;
var Root = styled72.div`
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid
    ${({ $invalid, theme }) => $invalid ? theme.colors.danger.base : theme.colors.border.strong};
  border-radius: ${({ theme }) => theme.radii.lg};

  &:has(> textarea:focus) {
    border-color: ${({ theme }) => theme.colors.primary.base};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary.subtle};
  }
`;
var Toolbar = styled72.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => theme.spacing[1.5]} ${({ theme }) => theme.spacing[2]};
  background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
`;
var Modes = styled72.div`
  display: inline-flex;
  padding: 2px;
  background-color: ${({ theme }) => theme.colors.background.surfaceActive};
  border-radius: ${({ theme }) => theme.radii.md};
`;
var ModeButton = styled72.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  padding: 2px ${({ theme }) => theme.spacing[2]};
  font: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ $active, theme }) => $active ? theme.colors.text.heading : theme.colors.text.muted};
  background-color: ${({ $active, theme }) => $active ? theme.colors.background.surface : "transparent"};
  border: 0;
  border-radius: ${({ theme }) => theme.radii.base};
  cursor: pointer;
`;
var FormatButtons = styled72.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
`;
var FormatButton = styled72.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  color: ${({ theme }) => theme.colors.text.body};
  background: none;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.base};
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text.heading};
    background-color: ${({ theme }) => theme.colors.background.surfaceActive};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary.base};
    outline-offset: 1px;
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.text.muted};
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
var Separator = styled72.span`
  width: 1px;
  height: 18px;
  margin: 0 ${({ theme }) => theme.spacing[1]};
  background-color: ${({ theme }) => theme.colors.border.hover};
`;
var Input2 = styled72.textarea`
  display: block;
  width: 100%;
  padding: ${({ theme }) => theme.spacing[3]};
  font-family: ${({ theme }) => theme.typography.fonts.mono};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.body};
  resize: vertical;
  background: transparent;
  border: 0;
  outline: none;

  &[hidden] {
    display: none;
  }
`;
var Preview = styled72.div`
  padding: ${({ theme }) => theme.spacing[3]};
  color: ${({ theme }) => theme.colors.text.body};
`;
var Empty = styled72.em`
  color: ${({ theme }) => theme.colors.text.muted};
`;
var ACTIONS = {
  heading: { icon: "heading", label: "Titre" },
  bold: { icon: "bold", label: "Gras (Ctrl+B)" },
  italic: { icon: "italic", label: "Italique (Ctrl+I)" },
  strike: { icon: "strikethrough", label: "Barr\xE9" },
  highlight: { icon: "highlighter", label: "Surlign\xE9" },
  ul: { icon: "list", label: "Liste \xE0 puces" },
  ol: { icon: "list-ordered", label: "Liste num\xE9rot\xE9e" },
  task: { icon: "list-checks", label: "Liste de t\xE2ches" },
  quote: { icon: "quote", label: "Citation" },
  code: { icon: "code", label: "Code (Ctrl+E)" },
  codeblock: { icon: "file-code", label: "Bloc de code" },
  link: { icon: "link", label: "Lien (Ctrl+K)" }
};
var ALL_ACTIONS = [
  "heading",
  "bold",
  "italic",
  "strike",
  "highlight",
  "separator",
  "ul",
  "ol",
  "task",
  "quote",
  "separator",
  "code",
  "codeblock",
  "link"
];
var MarkdownEditor = ({
  value,
  onChange,
  label,
  hint,
  error,
  required,
  placeholder,
  rows = 6,
  maxLength,
  autoFocus,
  actions = ALL_ACTIONS,
  "aria-label": ariaLabel
}) => {
  const id = useId11();
  const { textareaRef, mode, setMode, applyAction, onKeyDown, previewMinHeight } = useMarkdownEditor();
  const isPreview = mode === "preview";
  return /* @__PURE__ */ jsxs30(Field, { children: [
    label && /* @__PURE__ */ jsx45(Label, { htmlFor: id, $required: required, children: label }),
    /* @__PURE__ */ jsxs30(Root, { $invalid: Boolean(error), children: [
      /* @__PURE__ */ jsxs30(Toolbar, { children: [
        /* @__PURE__ */ jsxs30(Modes, { role: "radiogroup", "aria-label": "Mode de l'\xE9diteur", children: [
          /* @__PURE__ */ jsxs30(
            ModeButton,
            {
              type: "button",
              role: "radio",
              "aria-checked": !isPreview,
              $active: !isPreview,
              onClick: () => setMode("write"),
              children: [
                /* @__PURE__ */ jsx45(Icon13, { name: "pencil", size: 12 }),
                " \xC9crire"
              ]
            }
          ),
          /* @__PURE__ */ jsxs30(
            ModeButton,
            {
              type: "button",
              role: "radio",
              "aria-checked": isPreview,
              $active: isPreview,
              onClick: () => setMode("preview"),
              children: [
                /* @__PURE__ */ jsx45(Icon13, { name: "eye", size: 12 }),
                " Aper\xE7u"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx45(FormatButtons, { role: "toolbar", "aria-label": "Mise en forme", children: actions.map(
          (action, index) => action === "separator" ? /* @__PURE__ */ jsx45(Separator, { "aria-hidden": "true" }, `separator-${index}`) : /* @__PURE__ */ jsx45(Fragment5, { children: /* @__PURE__ */ jsx45(
            FormatButton,
            {
              type: "button",
              title: ACTIONS[action].label,
              "aria-label": ACTIONS[action].label,
              disabled: isPreview,
              onClick: () => applyAction(action),
              children: /* @__PURE__ */ jsx45(Icon13, { name: ACTIONS[action].icon, size: 15 })
            }
          ) }, action)
        ) })
      ] }),
      /* @__PURE__ */ jsx45(
        Input2,
        {
          id,
          ref: textareaRef,
          hidden: isPreview,
          value,
          rows,
          required,
          maxLength,
          placeholder,
          autoFocus,
          "aria-label": label ? void 0 : ariaLabel,
          "aria-invalid": Boolean(error),
          onChange: (event) => onChange(event.target.value),
          onKeyDown
        }
      ),
      isPreview && /* @__PURE__ */ jsx45(Preview, { style: { minHeight: previewMinHeight }, children: value.trim() ? /* @__PURE__ */ jsx45(MarkdownViewer, { breaks: true, children: value }) : /* @__PURE__ */ jsx45(Empty, { children: "Rien \xE0 pr\xE9visualiser." }) })
    ] }),
    (error || hint) && /* @__PURE__ */ jsx45(HelperText, { $state: error ? "invalid" : void 0, children: error ?? hint })
  ] });
};

// src/ui/components/Forms/SelectableCard.tsx
import { forwardRef as forwardRef10, useId as useId12 } from "react";
import { styled as styled73 } from "styled-components";
import { Icon as Icon14 } from "core-react/icons";
import { jsx as jsx46, jsxs as jsxs31 } from "react/jsx-runtime";
var SelectableCard = forwardRef10(
  ({ type = "radio", title, description, icon, id: customId, ...rest }, ref) => {
    const generatedId = useId12();
    const id = customId || generatedId;
    return /* @__PURE__ */ jsxs31(Root2, { children: [
      /* @__PURE__ */ jsx46(HiddenInput2, { ref, id, type, ...rest }),
      /* @__PURE__ */ jsxs31(CardLabel, { htmlFor: id, children: [
        icon && /* @__PURE__ */ jsx46(CardIcon, { "aria-hidden": "true", children: /* @__PURE__ */ jsx46(Icon14, { name: icon, size: 22 }) }),
        /* @__PURE__ */ jsxs31(CardText, { children: [
          /* @__PURE__ */ jsx46("strong", { children: title }),
          description && /* @__PURE__ */ jsx46("span", { children: description })
        ] }),
        /* @__PURE__ */ jsx46(Check, { "aria-hidden": "true", children: /* @__PURE__ */ jsx46(Icon14, { name: "check", size: 20 }) })
      ] })
    ] });
  }
);
SelectableCard.displayName = "SelectableCard";
var Root2 = styled73.div`
  position: relative;
  display: flex;
`;
var HiddenInput2 = styled73.input`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
var Check = styled73.span`
  display: inline-flex;
  margin-left: auto;
  color: ${({ theme }) => theme.colors.primary.base};
  opacity: 0;
  transform: scale(0.5);
  transition:
    opacity 0.15s ease,
    transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 0.15s ease;
  }
`;
var CardLabel = styled73.label`
  display: flex;
  flex: 1;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[4]};
  padding: ${({ theme }) => theme.spacing[4]};
  border-radius: ${({ theme }) => theme.radii.md};
  background-color: ${({ theme }) => theme.colors.background.surface};
  box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.border.hover};
  color: ${({ theme }) => theme.colors.text.body};
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  }

  ${HiddenInput2}:focus-visible + & {
    outline: 2px solid ${({ theme }) => theme.colors.primary.base};
    outline-offset: 2px;
  }

  ${HiddenInput2}:checked + & {
    background-color: ${({ theme }) => theme.colors.primary.subtle};
    box-shadow: inset 0 0 0 2px ${({ theme }) => theme.colors.primary.base};
    color: ${({ theme }) => theme.colors.primary.dark};
  }

  ${HiddenInput2}:checked + & ${Check} {
    opacity: 1;
    transform: scale(1);
  }

  ${HiddenInput2}:disabled + & {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
var CardIcon = styled73.span`
  display: inline-flex;
  color: ${({ theme }) => theme.colors.primary.base};
`;
var CardText = styled73.span`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[0.5]};

  strong {
    font-weight: ${({ theme }) => theme.typography.weights.semibold};
  }

  span {
    font-size: ${({ theme }) => theme.typography.sizes.sm};
    color: ${({ theme }) => theme.colors.text.muted};
  }
`;

// src/ui/components/Forms/TagInput/TagInput.tsx
import { useTheme as useTheme2 } from "styled-components";
import { jsx as jsx47 } from "react/jsx-runtime";
var toOption = ({ id, label, color }) => ({ value: id, label, color });
var TagInput = ({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder = "Ajouter un tag\u2026",
  allowCreate = true,
  error,
  hint,
  id,
  className,
  style
}) => {
  const theme = useTheme2();
  const known = new Map([...suggestions, ...value].map((tag) => [tag.id, tag]));
  return /* @__PURE__ */ jsx47(
    MultiAutocomplete,
    {
      id,
      className,
      style: { marginBottom: 0, ...style },
      label,
      hint,
      error,
      placeholder,
      options: suggestions.map(toOption),
      value: value.map(toOption),
      allowFreeValue: allowCreate,
      createOption: (text) => ({
        value: text.toLowerCase(),
        label: text,
        color: theme.colors.primary.scale[500]
      }),
      onChange: (next) => onChange(
        next.map(
          (option) => known.get(option.value) ?? { id: option.value, label: option.label, color: option.color }
        )
      )
    }
  );
};

// src/ui/components/Grid/Col.tsx
import { styled as styled74, css as css25 } from "styled-components";
var computeWidth = (span) => {
  if (!span) return "";
  if (span === "auto") {
    return css25`
      flex: 1 0 0%;
      width: auto;
      max-width: 100%;
    `;
  }
  const pct = `${span / 12 * 100}%`;
  return css25`
    flex: 0 0 auto;
    width: ${pct};
  `;
};
var Col = styled74.div.attrs((props) => ({
  as: props.as || "div"
}))`
  box-sizing: border-box;
  flex: 0 0 auto;
  width: 100%;

  ${({ $span }) => computeWidth($span)}
  ${({ $offset }) => $offset && css25`
      margin-left: ${$offset / 12 * 100}%;
    `}

  ${({ $sm, theme }) => $sm && css25`
      ${theme.media.up("sm")} {
        ${computeWidth($sm)}
      }
    `}

  ${({ $md, theme }) => $md && css25`
      ${theme.media.up("md")} {
        ${computeWidth($md)}
      }
    `}

  ${({ $lg, theme }) => $lg && css25`
      ${theme.media.up("lg")} {
        ${computeWidth($lg)}
      }
    `}

  ${({ $xl, theme }) => $xl && css25`
      ${theme.media.up("xl")} {
        ${computeWidth($xl)}
      }
    `}
`;

// src/ui/components/Grid/Columns.tsx
import { styled as styled75 } from "styled-components";
var Columns = styled75.div.attrs((props) => ({
  as: props.as || "div"
}))`
  columns: ${({ $count, $width }) => {
  if ($count && $width) return `${$count} ${$width}`;
  if ($count) return `${$count}`;
  if ($width) return $width;
  return "auto";
}};
  column-gap: ${({ $gap, theme }) => $gap || theme.spacing[4]};
  ${({ $rule }) => $rule && `column-rule: ${$rule};`}

  /* Empêche les cartes enfants de se couper en deux entre deux colonnes */
  & > * {
    break-inside: avoid;
    margin-bottom: ${({ $gap, theme }) => $gap || theme.spacing[4]};
  }
`;

// src/ui/components/Grid/Container.tsx
import { styled as styled76, css as css26 } from "styled-components";
var Container3 = styled76.div.attrs((props) => ({
  as: props.as || "div"
}))`
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  padding-right: ${({ theme }) => theme.spacing[4]};
  padding-left: ${({ theme }) => theme.spacing[4]};

  ${({ $fluid, theme }) => !$fluid && css26`
      ${theme.media.up("sm")} {
        max-width: 540px;
      }
      ${theme.media.up("md")} {
        max-width: 720px;
      }
      ${theme.media.up("lg")} {
        max-width: 960px;
      }
      ${theme.media.up("xl")} {
        max-width: 1140px;
      }
      ${theme.media.up("xxl")} {
        max-width: 1320px;
      }
    `}
`;

// src/ui/components/Grid/Flex.tsx
import { styled as styled77 } from "styled-components";
var Flex = styled77.div.attrs((props) => ({
  as: props.as || "div"
}))`
  display: ${({ $inline }) => $inline ? "inline-flex" : "flex"};
  flex-direction: ${({ $direction = "row" }) => $direction};
  justify-content: ${({ $justify = "flex-start" }) => $justify};
  align-items: ${({ $align = "stretch" }) => $align};
  flex-wrap: ${({ $wrap = "nowrap" }) => $wrap};
  gap: ${({ $gap, theme }) => $gap || theme.spacing[0]};
`;

// src/ui/components/Grid/Grid.tsx
import { styled as styled78 } from "styled-components";
var Grid = styled78.div.attrs((props) => ({
  as: props.as || "div"
}))`
  display: grid;
  grid-template-columns: ${({ $columns = 1 }) => typeof $columns === "number" ? `repeat(${$columns}, 1fr)` : $columns};
  grid-template-rows: ${({ $rows }) => $rows ? typeof $rows === "number" ? `repeat(${$rows}, 1fr)` : $rows : "auto"};
  gap: ${({ $gap, theme }) => $gap || theme.spacing[0]};
  ${({ $columnGap }) => $columnGap && `column-gap: ${$columnGap};`}
  ${({ $rowGap }) => $rowGap && `row-gap: ${$rowGap};`}
  align-items: ${({ $alignItems = "stretch" }) => $alignItems};
  justify-items: ${({ $justifyItems = "stretch" }) => $justifyItems};
`;

// src/ui/components/Grid/Row.tsx
import { styled as styled79 } from "styled-components";
var Row = styled79.div.attrs((props) => ({
  as: props.as || "div"
}))`
  display: flex;
  flex-wrap: wrap;
  margin-right: -${({ $gutter, theme }) => $gutter || theme.spacing[2]};
  margin-left: -${({ $gutter, theme }) => $gutter || theme.spacing[2]};

  & > * {
    padding-right: ${({ $gutter, theme }) => $gutter || theme.spacing[2]};
    padding-left: ${({ $gutter, theme }) => $gutter || theme.spacing[2]};
  }
`;

// src/ui/components/Navigation/BackButton/BackButton.tsx
import { Icon as Icon15 } from "core-react/icons";
import "react";
import { useUI as useUI4 } from "core-react";
import { styled as styled80 } from "styled-components";
import { jsx as jsx48, jsxs as jsxs32 } from "react/jsx-runtime";
var StyledBackButton = styled80.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[2.5]}`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.text.muted};
  background: transparent;
  border: none;
  border-radius: ${({ theme }) => theme.radii.base};
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text.heading};
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
var BackButton = ({ label = "Retour", fallbackUrl, onClick, ...rest }) => {
  const { navigation: router } = useUI4();
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
      return;
    }
    if (window.history.length > 1) {
      router.back();
    } else if (fallbackUrl) {
      router.push(fallbackUrl);
    }
  };
  return /* @__PURE__ */ jsxs32(StyledBackButton, { type: "button", onClick: handleClick, ...rest, children: [
    /* @__PURE__ */ jsx48(Icon15, { name: "arrow-left", size: 18 }),
    label && /* @__PURE__ */ jsx48("span", { children: label })
  ] });
};

// src/ui/components/Navigation/Breadcrumb/Breadcrumb.tsx
import { Icon as Icon17 } from "core-react/icons";
import React14 from "react";
import { styled as styled83 } from "styled-components";

// src/ui/components/Navigation/Breadcrumb/BreadcrumbContainer.tsx
import "react";
import { styled as styled81 } from "styled-components";
import { jsx as jsx49 } from "react/jsx-runtime";
var Nav = styled81.nav`
  display: flex;
  align-items: center;
  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing?.[2] || "8px"};
`;
var OrderedList = styled81.ol`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  list-style: none;
  margin: 0;
  padding: 0;
`;
var BreadcrumbContainer = ({ children, ...props }) => /* @__PURE__ */ jsx49(Nav, { "aria-label": "Fil d'Ariane", ...props, children: /* @__PURE__ */ jsx49(OrderedList, { children }) });

// src/ui/components/Navigation/Breadcrumb/BreadcrumbItem.tsx
import { Icon as Icon16 } from "core-react/icons";
import "react";
import { styled as styled82, css as css27 } from "styled-components";
import { useLinkProps as useLinkProps4 } from "core-react";
import { Fragment as Fragment6, jsx as jsx50, jsxs as jsxs33 } from "react/jsx-runtime";
var ItemLi = styled82.li`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 1.4;
`;
var interactiveStyles = css27`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colors.text.muted};
  text-decoration: none;
  font-weight: 500;
  border-radius: 6px;
  padding: 2px 6px;
  margin: -2px -6px;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text.heading};
    background-color: ${({ theme }) => theme.colors.background.surfaceHover || "rgba(0, 0, 0, 0.04)"};
  }
`;
var StyledLink = styled82.a`
  ${interactiveStyles}
`;
var StyledButton = styled82.button`
  ${interactiveStyles}
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
  font-size: inherit;
`;
var ActiveSpan = styled82.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colors.text.heading};
  font-weight: 600;
  max-width: 260px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
var BreadcrumbItem = ({
  children,
  to,
  onClick,
  icon,
  active = false
}) => {
  const linkProps = useLinkProps4(to);
  const content = /* @__PURE__ */ jsxs33(Fragment6, { children: [
    icon && /* @__PURE__ */ jsx50(Icon16, { name: icon, size: 15 }),
    /* @__PURE__ */ jsx50("span", { children })
  ] });
  return /* @__PURE__ */ jsx50(ItemLi, { children: active ? /* @__PURE__ */ jsx50(ActiveSpan, { "aria-current": "page", children: content }) : to ? /* @__PURE__ */ jsx50(StyledLink, { ...linkProps, children: content }) : onClick ? /* @__PURE__ */ jsx50(StyledButton, { type: "button", onClick, children: content }) : /* @__PURE__ */ jsx50(ActiveSpan, { children: content }) });
};

// src/ui/components/Navigation/Breadcrumb/Breadcrumb.tsx
import { jsx as jsx51, jsxs as jsxs34 } from "react/jsx-runtime";
var Separator2 = styled83.li`
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.text.muted};
  opacity: 0.6;
  user-select: none;
`;
var Breadcrumb = ({
  items,
  separatorIcon = "chevron-right",
  children,
  className
}) => {
  const elements = items ? items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    return /* @__PURE__ */ jsx51(
      BreadcrumbItem,
      {
        to: item.to,
        onClick: item.onClick,
        icon: item.icon,
        active: item.active ?? isLast,
        children: item.label
      },
      idx
    );
  }) : React14.Children.toArray(children);
  return /* @__PURE__ */ jsx51(BreadcrumbContainer, { className, children: elements.map((el, index) => /* @__PURE__ */ jsxs34(React14.Fragment, { children: [
    index > 0 && /* @__PURE__ */ jsx51(Separator2, { "aria-hidden": "true", children: /* @__PURE__ */ jsx51(Icon17, { name: separatorIcon, size: 15 }) }),
    el
  ] }, index)) });
};

// src/ui/components/Navigation/Dropdown/Dropdown.tsx
import { useEffect as useEffect7, useRef as useRef6, useState as useState7 } from "react";
import { styled as styled86 } from "styled-components";

// src/ui/components/Navigation/Dropdown/DropdownContext.tsx
import { createContext as createContext3, useContext as useContext3 } from "react";
var GenericDropdownContext = createContext3(null);
var useGenericDropdown = () => {
  const ctx = useContext3(GenericDropdownContext);
  if (!ctx) {
    throw new Error("Doit \xEAtre utilis\xE9 \xE0 l\u2019int\xE9rieur d\u2019un <Dropdown>");
  }
  return ctx;
};

// src/ui/components/Navigation/Dropdown/DropdownItem.tsx
import "react";
import { styled as styled84, css as css28 } from "styled-components";
import { jsx as jsx52, jsxs as jsxs35 } from "react/jsx-runtime";
var StyledItem = styled84.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  width: 100%;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[2.5]}`};
  border: none;
  background: transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  ${({ $variant, theme }) => $variant === "danger" ? css28`
          color: ${theme.colors.danger.base};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.danger.subtle};
            color: ${theme.colors.danger.dark};
          }
        ` : css28`
          color: ${theme.colors.text.body};
          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.surfaceHover};
            color: ${theme.colors.text.heading};
          }
        `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
var DropdownDivider = styled84.li`
  height: 1px;
  margin: ${({ theme }) => `${theme.spacing[1]} 0`};
  background-color: ${({ theme }) => theme.colors.border.default};
`;
var DropdownItem = ({
  icon,
  variant = "default",
  onClick,
  children,
  ...rest
}) => {
  const { close } = useGenericDropdown();
  return /* @__PURE__ */ jsx52("li", { role: "none", children: /* @__PURE__ */ jsxs35(
    StyledItem,
    {
      type: "button",
      role: "menuitem",
      $variant: variant,
      onClick: (e) => {
        onClick?.(e);
        close();
      },
      ...rest,
      children: [
        icon,
        /* @__PURE__ */ jsx52("span", { children })
      ]
    }
  ) });
};

// src/ui/components/Navigation/Dropdown/DropdownMenu.tsx
import { styled as styled85 } from "styled-components";
import { jsx as jsx53 } from "react/jsx-runtime";
var MenuList = styled85.ul`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing[1]});
  ${({ $align }) => $align === "right" ? "right: 0;" : "left: 0;"}
  z-index: 950;
  display: ${({ $isOpen }) => $isOpen ? "flex" : "none"};
  flex-direction: column;
  min-width: ${({ $minWidth }) => $minWidth};
  margin: 0;
  padding: ${({ theme }) => theme.spacing[1.5]};
  list-style: none;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;
var DropdownMenu = ({
  align = "right",
  minWidth = "180px",
  children,
  ...rest
}) => {
  const { isOpen } = useGenericDropdown();
  return /* @__PURE__ */ jsx53(MenuList, { $isOpen: isOpen, $align: align, $minWidth: minWidth, role: "menu", ...rest, children });
};

// src/ui/components/Navigation/Dropdown/Dropdown.tsx
import { jsx as jsx54 } from "react/jsx-runtime";
var Wrapper3 = styled86.div`
  position: relative;
  display: inline-flex;
`;
var TriggerButton = styled86.div`
  display: inline-flex;
  cursor: pointer;
`;
var DropdownTrigger = ({ children, onClick, ...rest }) => {
  const { isOpen, toggle } = useGenericDropdown();
  return /* @__PURE__ */ jsx54(
    TriggerButton,
    {
      onClick: (e) => {
        onClick?.(e);
        toggle();
      },
      "aria-haspopup": "menu",
      "aria-expanded": isOpen,
      ...rest,
      children
    }
  );
};
var DropdownRoot = ({ children, ...rest }) => {
  const [isOpen, setIsOpen] = useState7(false);
  const ref = useRef6(null);
  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);
  useEffect7(() => {
    if (!isOpen) return;
    const onOutsideClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) close();
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);
  return /* @__PURE__ */ jsx54(GenericDropdownContext.Provider, { value: { isOpen, toggle, close }, children: /* @__PURE__ */ jsx54(Wrapper3, { ref, ...rest, children }) });
};
var Dropdown = Object.assign(DropdownRoot, {
  Trigger: DropdownTrigger,
  Menu: DropdownMenu,
  Item: DropdownItem,
  Divider: DropdownDivider
});

// src/ui/components/Navigation/Navbar/Navbar.tsx
import { useState as useState8 } from "react";
import { styled as styled87, css as css29 } from "styled-components";

// src/ui/components/Navigation/Navbar/NavbarContext.tsx
import { createContext as createContext4, useContext as useContext4 } from "react";
var NavbarContext = createContext4(null);
var useNavbar = () => {
  const context = useContext4(NavbarContext);
  if (!context) {
    throw new Error("Les sous-composants Navbar doivent \xEAtre utilis\xE9s dans <Navbar>");
  }
  return context;
};

// src/ui/components/Navigation/Navbar/Navbar.tsx
import { jsx as jsx55 } from "react/jsx-runtime";
var StyledNav = styled87.nav`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 56px;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[4]}`};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
  box-sizing: border-box;

  ${({ $sticky }) => $sticky && css29`
      position: sticky;
      top: 0;
      z-index: 100;
    `}
`;
var Navbar = ({
  sticky,
  breakpoint,
  isOpen: controlledIsOpen,
  onToggle,
  children,
  ...props
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState8(false);
  const isControlled = controlledIsOpen !== void 0;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalIsOpen(next);
    onToggle?.(next);
  };
  const close = () => {
    if (!isControlled) setInternalIsOpen(false);
    onToggle?.(false);
  };
  return /* @__PURE__ */ jsx55(NavbarContext.Provider, { value: { isOpen, toggle, close, breakpoint }, children: /* @__PURE__ */ jsx55(StyledNav, { $sticky: sticky, ...props, children }) });
};

// src/ui/components/Navigation/Navbar/NavbarBrand.tsx
import { styled as styled88 } from "styled-components";
var NavbarBrand = styled88.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  font-size: ${({ theme }) => theme.typography.sizes.base};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  color: ${({ theme }) => theme.colors.text.heading};
  text-decoration: none;
  user-select: none;
`;

// src/ui/components/Navigation/Navbar/NavbarCollapse.tsx
import "react";
import { styled as styled89, css as css30 } from "styled-components";
import { jsx as jsx56 } from "react/jsx-runtime";
var CollapseWrapper = styled89.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;

  ${({ $breakpoint, $isOpen, theme }) => $breakpoint && css30`
      @media (max-width: ${theme.breakpoints[$breakpoint]}) {
        display: ${$isOpen ? "flex" : "none"};
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        margin-top: ${theme.spacing[2]};
        padding-top: ${theme.spacing[2]};
        border-top: 1px solid ${theme.colors.border.default};
        gap: ${theme.spacing[2]};
      }
    `}
`;
var NavbarCollapse = ({
  children,
  ...props
}) => {
  const { isOpen, breakpoint } = useNavbar();
  return /* @__PURE__ */ jsx56(CollapseWrapper, { $isOpen: isOpen, $breakpoint: breakpoint, ...props, children });
};

// src/ui/components/Navigation/Navbar/NavbarDropdown.tsx
import { useLinkProps as useLinkProps5 } from "core-react";
import { useEffect as useEffect8, useRef as useRef7, useState as useState9 } from "react";
import { styled as styled90, css as css31 } from "styled-components";

// src/ui/components/Navigation/Navbar/NavbarDropdownContext.tsx
import { createContext as createContext5, useContext as useContext5 } from "react";
var DropdownContext = createContext5(null);
var useDropdown = () => {
  const ctx = useContext5(DropdownContext);
  if (!ctx) throw new Error("Utiliser les \xE9l\xE9ments Dropdown dans <NavbarDropdown>");
  return ctx;
};

// src/ui/components/Navigation/Navbar/NavbarDropdown.tsx
import { jsx as jsx57 } from "react/jsx-runtime";
var DropdownContainer = styled90.div`
  position: relative;
  display: inline-flex;
`;
var DropdownToggleBtn = styled90.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[3]}`};
  background: transparent;
  border: none;
  border-radius: ${({ theme }) => theme.radii.base};
  color: ${({ theme }) => theme.colors.text.body};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.heading};
  }
`;
var MenuWrapper = styled90.ul`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing[1.5]});
  ${({ $align }) => $align === "right" ? "right: 0;" : "left: 0;"};
  z-index: 1000;
  display: ${({ $isOpen }) => $isOpen ? "flex" : "none"};
  flex-direction: column;
  min-width: 260px;
  max-width: 340px;
  margin: 0;
  padding: ${({ theme }) => theme.spacing[2]};
  list-style: none;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: none;
  border-radius: 0.45rem;
  box-shadow: ${({ theme }) => theme.shadows.md};
  box-sizing: border-box;
`;
var HeaderLi = styled90.li`
  padding: ${({ theme }) => `${theme.spacing[2]}${theme.spacing[3]}`};
  margin-bottom: ${({ theme }) => theme.spacing[1]};
`;
var ItemLi2 = styled90.li`
  width: 100%;
`;
var ItemBtn = styled90.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: ${({ theme }) => theme.spacing[2.5]};
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  color: ${({ theme }) => theme.colors.text.body};
  background: transparent;
  border: none;
  border-radius: 0.45rem;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.heading};
  }

  ${({ $active, theme }) => $active && css31`
      background-color: ${theme.colors.primary.subtle};
      color: ${theme.colors.primary.base};
    `}
`;
var DividerLi = styled90.li`
  margin: ${({ theme }) => `${theme.spacing[1.5]} 0`};
  border: none;
  height: 1px;
  background-color: ${({ theme }) => theme.colors.border.default};
`;
var NavbarDropdown = ({ children }) => {
  const [isOpen, setIsOpen] = useState9(false);
  const containerRef = useRef7(null);
  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);
  useEffect8(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        close();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);
  return /* @__PURE__ */ jsx57(DropdownContext.Provider, { value: { isOpen, toggle, close }, children: /* @__PURE__ */ jsx57(DropdownContainer, { ref: containerRef, children }) });
};
var NavbarDropdownToggle = ({
  children,
  ...props
}) => {
  const { isOpen, toggle } = useDropdown();
  return /* @__PURE__ */ jsx57(DropdownToggleBtn, { type: "button", onClick: toggle, "aria-haspopup": "true", "aria-expanded": isOpen, ...props, children });
};
var NavbarDropdownMenu = ({ children, align = "right" }) => {
  const { isOpen } = useDropdown();
  return /* @__PURE__ */ jsx57(MenuWrapper, { $isOpen: isOpen, $align: align, role: "menu", children });
};
var NavbarDropdownItem = ({
  as,
  children,
  onClick,
  active,
  href,
  ...props
}) => {
  const { close } = useDropdown();
  const linkProps = useLinkProps5(href, as);
  return /* @__PURE__ */ jsx57(ItemLi2, { role: "none", children: /* @__PURE__ */ jsx57(
    ItemBtn,
    {
      ...linkProps,
      role: "menuitem",
      $active: active,
      onClick: (e) => {
        onClick?.(e);
        close();
      },
      ...props,
      children
    }
  ) });
};
var NavbarDropdownHeader = ({ children }) => /* @__PURE__ */ jsx57(HeaderLi, { role: "presentation", children });
var NavbarDropdownDivider = () => /* @__PURE__ */ jsx57(DividerLi, { role: "separator" });

// src/ui/components/Navigation/Navbar/NavbarItem.tsx
import { styled as styled91 } from "styled-components";
var NavbarItem = styled91.div`
  display: flex;
  align-items: center;
`;

// src/ui/components/Navigation/Navbar/NavbarLink.tsx
import { useLinkProps as useLinkProps6 } from "core-react";
import { styled as styled92, css as css32 } from "styled-components";
import { jsx as jsx58 } from "react/jsx-runtime";
var NavbarLinkBase = styled92.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[3]}`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  border: none;
  background: transparent;
  border-radius: ${({ theme }) => theme.radii.base};
  cursor: pointer;
  text-decoration: none;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  color: ${({ $active, theme }) => $active ? theme.colors.primary.base : theme.colors.text.body};

  ${({ $active, theme }) => $active ? css32`
          background-color: ${theme.colors.primary.subtle};
        ` : css32`
          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.surfaceHover};
            color: ${theme.colors.text.heading};
          }
        `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
var NavbarLink = ({ href, as, ...props }) => /* @__PURE__ */ jsx58(NavbarLinkBase, { ...props, ...useLinkProps6(href, as) });

// src/ui/components/Navigation/Navbar/NavbarNav.tsx
import { styled as styled93 } from "styled-components";
var NavbarNav = styled93.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`;

// src/ui/components/Navigation/Navbar/NavbarToggle.tsx
import { Icon as Icon18 } from "core-react/icons";
import "react";
import { styled as styled94, css as css33 } from "styled-components";
import { jsx as jsx59 } from "react/jsx-runtime";
var ToggleButton = styled94.button`
  display: none;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing[2]};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.base};
  color: ${({ theme }) => theme.colors.text.body};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.heading};
  }

  ${({ $breakpoint, theme }) => $breakpoint && css33`
      @media (max-width: ${theme.breakpoints[$breakpoint]}) {
        display: inline-flex;
      }
    `}
`;
var NavbarToggle = ({ children, ...props }) => {
  const { isOpen, toggle, breakpoint } = useNavbar();
  return /* @__PURE__ */ jsx59(
    ToggleButton,
    {
      type: "button",
      $breakpoint: breakpoint,
      onClick: toggle,
      "aria-expanded": isOpen,
      "aria-label": "Basculer la navigation",
      ...props,
      children: children ?? /* @__PURE__ */ jsx59(Icon18, { name: isOpen ? "close" : "menu", size: 20 })
    }
  );
};

// src/ui/components/Navigation/Pagination/Pagination.tsx
import { Icon as Icon19 } from "core-react/icons";
import { useMemo as useMemo4 } from "react";

// src/ui/components/Navigation/Pagination/PaginationButton.tsx
import "react";
import { styled as styled95, css as css34 } from "styled-components";
import { jsx as jsx60 } from "react/jsx-runtime";
var StyledButton2 = styled95.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  padding: 0 ${({ theme }) => theme.spacing[1.5]};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  border-radius: ${({ theme }) => theme.radii.base};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surface};
  color: ${({ theme }) => theme.colors.text.body};
  cursor: pointer;
  user-select: none;
  transition: all 0.15s ease;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primary.base};
    color: ${({ theme }) => theme.colors.primary.base};
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
  }

  ${({ $isActive, theme }) => $isActive && css34`
      background-color: ${theme.colors.primary.base};
      border-color: ${theme.colors.primary.base};
      color: ${theme.colors.white};
      font-weight: ${theme.typography.weights.semibold};

      &:hover:not(:disabled) {
        background-color: ${theme.colors.primary.hover};
        border-color: ${theme.colors.primary.hover};
        color: ${theme.colors.white};
      }
    `}

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;
var PaginationButton = ({
  isActive = false,
  type = "button",
  children,
  ...rest
}) => {
  return /* @__PURE__ */ jsx60(StyledButton2, { type, $isActive: isActive, "aria-current": isActive ? "page" : void 0, ...rest, children });
};

// src/ui/components/Navigation/Pagination/PaginationContainer.tsx
import "react";
import { styled as styled96 } from "styled-components";
import { jsx as jsx61 } from "react/jsx-runtime";
var Nav2 = styled96.nav`
  display: flex;
  justify-content: center;
`;
var List = styled96.ul`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  list-style: none;
  margin: 0;
  padding: 0;
`;
var PaginationContainer = ({
  children,
  "aria-label": ariaLabel = "Navigation pagination",
  ...rest
}) => {
  return /* @__PURE__ */ jsx61(Nav2, { "aria-label": ariaLabel, ...rest, children: /* @__PURE__ */ jsx61(List, { children }) });
};

// src/ui/components/Navigation/Pagination/PaginationEllipsis.tsx
import "react";
import { styled as styled97 } from "styled-components";
import { jsx as jsx62 } from "react/jsx-runtime";
var StyledEllipsis = styled97.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;
var PaginationEllipsis = ({ children = "\u2026", ...rest }) => {
  return /* @__PURE__ */ jsx62(StyledEllipsis, { "aria-hidden": "true", ...rest, children });
};

// src/ui/components/Navigation/Pagination/PaginationItem.tsx
import { styled as styled98 } from "styled-components";
var PaginationItem = styled98.li`
  display: inline-flex;
`;

// src/ui/components/Navigation/Pagination/Pagination.tsx
import { jsx as jsx63, jsxs as jsxs36 } from "react/jsx-runtime";
var range = (start, end) => {
  const length = end - start + 1;
  return Array.from({ length }, (_, idx) => idx + start);
};
var BasePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  disabled = false,
  ...rest
}) => {
  const paginationRange = useMemo4(() => {
    const totalPageNumbers = siblingCount + 5;
    if (totalPageNumbers >= totalPages) {
      return range(1, totalPages);
    }
    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);
    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;
    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      return [...range(1, leftItemCount), "DOTS", totalPages];
    }
    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      return [1, "DOTS", ...range(totalPages - rightItemCount + 1, totalPages)];
    }
    return [1, "DOTS", ...range(leftSiblingIndex, rightSiblingIndex), "DOTS", totalPages];
  }, [totalPages, siblingCount, currentPage]);
  if (totalPages <= 1) return null;
  return /* @__PURE__ */ jsxs36(PaginationContainer, { ...rest, children: [
    showFirstLast && /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(
      PaginationButton,
      {
        disabled: disabled || currentPage === 1,
        onClick: () => onPageChange(1),
        "aria-label": "Premi\xE8re page",
        children: /* @__PURE__ */ jsx63(Icon19, { name: "chevron-double-left", size: 16 })
      }
    ) }),
    /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(
      PaginationButton,
      {
        disabled: disabled || currentPage === 1,
        onClick: () => onPageChange(currentPage - 1),
        "aria-label": "Page pr\xE9c\xE9dente",
        children: /* @__PURE__ */ jsx63(Icon19, { name: "chevron-left", size: 16 })
      }
    ) }),
    paginationRange.map((pageNumber, idx) => {
      if (pageNumber === "DOTS") {
        return /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(PaginationEllipsis, {}) }, `dots-${idx}`);
      }
      const page = pageNumber;
      return /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(
        PaginationButton,
        {
          isActive: page === currentPage,
          disabled,
          onClick: () => onPageChange(page),
          "aria-label": `Page ${page}`,
          children: page
        }
      ) }, page);
    }),
    /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(
      PaginationButton,
      {
        disabled: disabled || currentPage === totalPages,
        onClick: () => onPageChange(currentPage + 1),
        "aria-label": "Page suivante",
        children: /* @__PURE__ */ jsx63(Icon19, { name: "chevron-right", size: 16 })
      }
    ) }),
    showFirstLast && /* @__PURE__ */ jsx63(PaginationItem, { children: /* @__PURE__ */ jsx63(
      PaginationButton,
      {
        disabled: disabled || currentPage === totalPages,
        onClick: () => onPageChange(totalPages),
        "aria-label": "Derni\xE8re page",
        children: /* @__PURE__ */ jsx63(Icon19, { name: "chevron-double-right", size: 16 })
      }
    ) })
  ] });
};
var Pagination = Object.assign(BasePagination, {
  Container: PaginationContainer,
  Item: PaginationItem,
  Button: PaginationButton,
  Ellipsis: PaginationEllipsis
});

// src/ui/components/Navigation/Sidebar/Sidebar.tsx
import { useContext as useContext7 } from "react";
import { styled as styled99, css as css35 } from "styled-components";

// src/ui/components/Navigation/Sidebar/SidebarContext.tsx
import { createContext as createContext6, useContext as useContext6, useState as useState10 } from "react";
import { jsx as jsx64 } from "react/jsx-runtime";
var SidebarContext = createContext6(null);
var useSidebar = () => {
  const context = useContext6(SidebarContext);
  if (!context) {
    throw new Error("Les sous-composants Sidebar doivent \xEAtre utilis\xE9s dans <SidebarProvider> ou <Sidebar>");
  }
  return context;
};
var SidebarProvider = ({
  children,
  breakpoint = "md",
  isOpen: controlledIsOpen,
  onToggle
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState10(false);
  const isControlled = controlledIsOpen !== void 0;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalIsOpen(next);
    onToggle?.(next);
  };
  const close = () => {
    if (!isControlled) setInternalIsOpen(false);
    onToggle?.(false);
  };
  return /* @__PURE__ */ jsx64(SidebarContext.Provider, { value: { isOpen, toggle, close, breakpoint }, children });
};

// src/ui/components/Navigation/Sidebar/Sidebar.tsx
import { Fragment as Fragment7, jsx as jsx65, jsxs as jsxs37 } from "react/jsx-runtime";
var Backdrop3 = styled99.div`
  display: none;

  ${({ $breakpoint, $isOpen, theme }) => $breakpoint && css35`
      @media (max-width: ${theme.breakpoints[$breakpoint]}) {
        display: ${$isOpen ? "block" : "none"};
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 998;
        backdrop-filter: blur(2px);
        transition: opacity 0.2s ease;
      }
    `}
`;
var StyledSidebar = styled99.aside`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: ${({ $width }) => $width};
  min-width: ${({ $width }) => $width};
  height: 100vh;
  position: sticky;
  top: 0;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border.default};
  box-sizing: border-box;
  overflow: hidden;
  transition: transform 0.25s ease-in-out;

  ${({ $breakpoint, $isOpen, theme }) => $breakpoint && css35`
      @media (max-width: ${theme.breakpoints[$breakpoint]}) {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        z-index: 999;
        box-shadow: ${theme.shadows.lg};
        transform: ${$isOpen ? "translateX(0)" : "translateX(-100%)"};
      }
    `}
`;
var SidebarInternal = ({
  width = "260px",
  breakpoint: overrideBreakpoint,
  isOpen: _isOpen,
  onToggle: _onToggle,
  children,
  ...props
}) => {
  const { isOpen, close, breakpoint } = useSidebar();
  const activeBreakpoint = overrideBreakpoint ?? breakpoint;
  return /* @__PURE__ */ jsxs37(Fragment7, { children: [
    /* @__PURE__ */ jsx65(Backdrop3, { $isOpen: isOpen, $breakpoint: activeBreakpoint, onClick: close }),
    /* @__PURE__ */ jsx65(StyledSidebar, { $isOpen: isOpen, $width: width, $breakpoint: activeBreakpoint, ...props, children })
  ] });
};
var Sidebar = ({ breakpoint = "md", isOpen, onToggle, ...props }) => {
  const existingContext = useContext7(SidebarContext);
  if (existingContext) {
    return /* @__PURE__ */ jsx65(SidebarInternal, { breakpoint, ...props });
  }
  return /* @__PURE__ */ jsx65(SidebarProvider, { breakpoint, isOpen, onToggle, children: /* @__PURE__ */ jsx65(SidebarInternal, { breakpoint, ...props }) });
};

// src/ui/components/Navigation/Sidebar/SidebarHeader.tsx
import { styled as styled100 } from "styled-components";
var SidebarHeader = styled100.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[4]}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
  box-sizing: border-box;
  gap: ${({ theme }) => theme.spacing[2]};
`;

// src/ui/components/Navigation/Sidebar/SidebarNav.tsx
import { styled as styled101 } from "styled-components";
var SidebarNav = styled101.nav`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[2]}`};
  gap: ${({ theme }) => theme.spacing[1]};
  overflow-y: auto;
  box-sizing: border-box;

  /* Scrollbar discrète */
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors.border.default};
    border-radius: ${({ theme }) => theme.radii.base};
  }
`;

// src/ui/components/Navigation/Sidebar/SidebarSection.tsx
import { styled as styled102 } from "styled-components";
var SidebarSection = styled102.span`
  display: block;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  margin-top: ${({ theme }) => theme.spacing[2]};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.text.muted ?? theme.colors.text.body};
  opacity: 0.7;
  user-select: none;
`;

// src/ui/components/Navigation/Sidebar/SidebarItem.tsx
import { styled as styled103 } from "styled-components";
var SidebarItem = styled103.div`
  display: flex;
  width: 100%;
`;

// src/ui/components/Navigation/Sidebar/SidebarLink.tsx
import { useLinkProps as useLinkProps7 } from "core-react";
import "react";
import { styled as styled104, css as css36 } from "styled-components";
import { jsx as jsx66, jsxs as jsxs38 } from "react/jsx-runtime";
var StyledLink2 = styled104.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: ${({ theme }) => theme.spacing[2.5]};
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  border: none;
  background: transparent;
  border-radius: ${({ theme }) => theme.radii.base};
  cursor: pointer;
  text-decoration: none;
  box-sizing: border-box;
  transition: all 0.15s ease;

  color: ${({ $active, theme }) => $active ? theme.colors.primary.base : theme.colors.text.body};

  ${({ $active, theme }) => $active ? css36`
          background-color: ${theme.colors.primary.subtle};
          font-weight: ${theme.typography.weights.semibold};
        ` : css36`
          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.surfaceHover};
            color: ${theme.colors.text.heading};
          }
        `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
var ContentSlot = styled104.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
`;
var BadgeSlot = styled104.span`
  display: inline-flex;
  align-items: center;
`;
var SidebarLink = ({
  as,
  active,
  icon,
  badge,
  children,
  onClick,
  href,
  ...props
}) => {
  const { close, breakpoint } = useSidebar();
  const linkProps = useLinkProps7(href, as);
  const handleClick = (e) => {
    onClick?.(e);
    if (breakpoint) close();
  };
  return /* @__PURE__ */ jsxs38(StyledLink2, { ...linkProps, $active: active, onClick: handleClick, ...props, children: [
    /* @__PURE__ */ jsxs38(ContentSlot, { children: [
      icon,
      children
    ] }),
    badge && /* @__PURE__ */ jsx66(BadgeSlot, { children: badge })
  ] });
};

// src/ui/components/Navigation/Sidebar/SidebarFooter.tsx
import { styled as styled105 } from "styled-components";
var SidebarFooter = styled105.div`
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => theme.spacing[3]};
  border-top: 1px solid ${({ theme }) => theme.colors.border.default};
  background-color: ${({ theme }) => theme.colors.background.surface};
  box-sizing: border-box;
  gap: ${({ theme }) => theme.spacing[2]};
`;

// src/ui/components/Navigation/Sidebar/SidebarToggle.tsx
import { Icon as Icon20 } from "core-react/icons";
import "react";
import { styled as styled106, css as css37 } from "styled-components";
import { jsx as jsx67 } from "react/jsx-runtime";
var ToggleButton2 = styled106.button`
  display: none;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing[2]};
  background: transparent;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.base};
  color: ${({ theme }) => theme.colors.text.body};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.heading};
  }

  ${({ $breakpoint, theme }) => $breakpoint && css37`
      @media (max-width: ${theme.breakpoints[$breakpoint]}) {
        display: inline-flex;
      }
    `}
`;
var SidebarToggle = ({ children, ...props }) => {
  const { isOpen, toggle, breakpoint } = useSidebar();
  return /* @__PURE__ */ jsx67(
    ToggleButton2,
    {
      type: "button",
      $breakpoint: breakpoint,
      onClick: toggle,
      "aria-expanded": isOpen,
      "aria-label": "Basculer la barre lat\xE9rale",
      ...props,
      children: children ?? /* @__PURE__ */ jsx67(Icon20, { name: isOpen ? "close" : "menu", size: 25 })
    }
  );
};

// src/ui/components/Navigation/Tabs/TabContent.tsx
import { styled as styled107 } from "styled-components";

// src/ui/components/Navigation/Tabs/TabsContext.tsx
import { createContext as createContext7, useContext as useContext8 } from "react";
var TabsContext = createContext7(null);
var useTabs = () => {
  const context = useContext8(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within a <Tabs>");
  }
  return context;
};

// src/ui/components/Navigation/Tabs/TabContent.tsx
import { jsx as jsx68 } from "react/jsx-runtime";
var ContentWrapper3 = styled107.div`
  padding-top: ${({ theme }) => theme.spacing[4]};
`;
var TabContent = ({ value, children, ...rest }) => {
  const { activeTab } = useTabs();
  if (activeTab !== value) return null;
  return /* @__PURE__ */ jsx68(ContentWrapper3, { role: "tabpanel", ...rest, children });
};

// src/ui/components/Navigation/Tabs/TabList.tsx
import { styled as styled108 } from "styled-components";
var TabList = styled108.div.attrs({
  role: "tablist"
})`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.default};
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

// src/ui/components/Navigation/Tabs/Tabs.tsx
import { useState as useState11 } from "react";
import { styled as styled109 } from "styled-components";
import { jsx as jsx69 } from "react/jsx-runtime";
var TabsRoot = styled109.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  min-width: 0;
`;
var Tabs = ({ defaultValue = "", value, onValueChange, children, ...rest }) => {
  const [internalValue, setInternalValue] = useState11(defaultValue);
  const activeTab = value !== void 0 ? value : internalValue;
  const setActiveTab = (nextValue) => {
    if (value === void 0) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };
  return /* @__PURE__ */ jsx69(TabsContext.Provider, { value: { activeTab, setActiveTab }, children: /* @__PURE__ */ jsx69(TabsRoot, { ...rest, children }) });
};

// src/ui/components/Navigation/Tabs/TabTrigger.tsx
import { styled as styled110, css as css38 } from "styled-components";
import { jsx as jsx70 } from "react/jsx-runtime";
var TriggerButton2 = styled110.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  padding: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[3.5]}`};
  font-family: inherit;
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ $active, theme }) => $active ? theme.typography.weights.semibold : theme.typography.weights.medium};
  color: ${({ $active, theme }) => $active ? theme.colors.primary.base : theme.colors.text.muted};
  background: transparent;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text.heading};
  }

  ${({ $active, theme }) => $active && css38`
      &::after {
        content: '';
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 2px;
        background-color: ${theme.colors.primary.base};
        border-radius: ${theme.radii.pill};
      }
    `}
`;
var TabTrigger = ({ value, disabled = false, children, ...rest }) => {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === value;
  return /* @__PURE__ */ jsx70(
    TriggerButton2,
    {
      type: "button",
      role: "tab",
      "aria-selected": isActive,
      $active: isActive,
      disabled,
      onClick: () => setActiveTab(value),
      ...rest,
      children
    }
  );
};

// src/ui/components/Navigation/ThemeModeSwitcher.tsx
import { useTheme as useTheme3 } from "core-react/theme";
import "react";
import { jsx as jsx71 } from "react/jsx-runtime";
var ICON_ONLY_OPTIONS = [
  { value: "system", icon: "laptop", title: "Syst\xE8me (suit le r\xE9glage de votre appareil)" },
  { value: "light", icon: "white-balance-sunny", title: "Th\xE8me clair" },
  { value: "dark", icon: "weather-night", title: "Th\xE8me sombre" }
];
var ThemeModeSwitcher = ({ ...props }) => {
  const { preference, setPreference } = useTheme3();
  return /* @__PURE__ */ jsx71(
    SegmentedControl,
    {
      "aria-label": "Mode d'affichage",
      options: ICON_ONLY_OPTIONS,
      value: preference,
      onChange: setPreference,
      ...props
    }
  );
};

// src/ui/components/Typo/Display.tsx
import { styled as styled111 } from "styled-components";
var displaySizes = {
  1: "5rem",
  2: "4.5rem",
  3: "4rem",
  4: "3.5rem",
  5: "3rem",
  6: "2.5rem"
};
var Display = styled111.h1.attrs((props) => ({
  as: props.as || "h1"
}))`
  font-family: ${({ theme }) => theme.typography.fonts.sans};
  font-weight: 300;
  line-height: ${({ theme }) => theme.typography.lineHeights.tight};
  text-align: ${({ $align }) => $align || "inherit"};
  font-size: ${({ $level = 1 }) => displaySizes[$level]};
  margin-top: 0;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
  letter-spacing: -0.02em;

  color: ${({ $color, theme }) => {
  switch ($color) {
    case "primary":
      return theme.colors.primary.base;
    case "secondary":
      return theme.colors.secondary.base;
    case "tertiary":
      return theme.colors.tertiary.base;
    case "success":
      return theme.colors.success.base;
    case "warning":
      return theme.colors.warning.base;
    case "info":
      return theme.colors.info.base;
    case "danger":
      return theme.colors.danger.base;
    case "muted":
      return theme.colors.text.muted;
    default:
      return theme.colors.text.heading;
  }
}};
`;

// src/ui/components/Typo/Lead.tsx
import { styled as styled112 } from "styled-components";
var Lead = styled112.p.attrs((props) => ({
  as: props.as || "p"
}))`
  font-size: 1.25rem;
  font-weight: 300;
  line-height: ${({ theme }) => theme.typography.lineHeights.relaxed};
  text-align: ${({ $align }) => $align || "inherit"};
  margin-top: 0;
  margin-bottom: ${({ theme }) => theme.spacing[4]};

  color: ${({ $color, theme }) => {
  switch ($color) {
    case "primary":
      return theme.colors.primary.base;
    case "secondary":
      return theme.colors.secondary.base;
    case "tertiary":
      return theme.colors.tertiary.base;
    case "success":
      return theme.colors.success.base;
    case "warning":
      return theme.colors.warning.base;
    case "info":
      return theme.colors.info.base;
    case "danger":
      return theme.colors.danger.base;
    case "muted":
      return theme.colors.text.muted;
    default:
      return theme.colors.text.muted;
  }
}};
`;

// src/ui/components/Typo/Text.tsx
import { styled as styled113, css as css39 } from "styled-components";
var weightMap = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700
};
var Text = styled113.span.attrs((props) => ({
  as: props.as || "span"
}))`
  text-align: ${({ $align }) => $align || "inherit"};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
  font-weight: ${({ $weight = "normal" }) => weightMap[$weight]};

  font-size: ${({ $size = "base", theme }) => {
  if ($size in theme.typography.sizes) {
    return theme.typography.sizes[$size];
  }
  return $size;
}};

  ${({ as, theme }) => as === "pre" && css39`
      font-family: ${theme.typography.fonts.mono};
      margin: 0;
    `}

  color: ${({ $color, as, theme }) => {
  if ($color) {
    switch ($color) {
      case "primary":
        return theme.colors.primary.base;
      case "secondary":
        return theme.colors.secondary.base;
      case "tertiary":
        return theme.colors.tertiary.base;
      case "success":
        return theme.colors.success.base;
      case "warning":
        return theme.colors.warning.base;
      case "info":
        return theme.colors.info.base;
      case "danger":
        return theme.colors.danger.base;
      case "muted":
        return theme.colors.text.muted;
    }
  }
  return as === "p" ? theme.colors.text.muted : theme.colors.text.body;
}};
`;

// src/ui/components/Typo/Title.tsx
import { styled as styled114 } from "styled-components";
var titleSizes = {
  h1: "2.25rem",
  h2: "1.875rem",
  h3: "1.5rem",
  h4: "1.25rem",
  h5: "1.125rem",
  h6: "1rem"
};
var Title3 = styled114.h1.attrs((props) => ({
  as: props.as || "h3"
}))`
  font-family: ${({ theme }) => theme.typography.fonts.sans};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: ${({ theme }) => theme.typography.lineHeights.tight};
  text-align: ${({ $align }) => $align || "inherit"};
  margin-top: 0;
  margin-bottom: ${({ theme }) => theme.spacing[2]};

  font-size: ${({ as = "h3" }) => titleSizes[as]};

  color: ${({ $color, theme }) => {
  switch ($color) {
    case "primary":
      return theme.colors.primary.base;
    case "secondary":
      return theme.colors.secondary.base;
    case "tertiary":
      return theme.colors.tertiary.base;
    case "success":
      return theme.colors.success.base;
    case "warning":
      return theme.colors.warning.base;
    case "info":
      return theme.colors.info.base;
    case "danger":
      return theme.colors.danger.base;
    case "muted":
      return theme.colors.text.muted;
    default:
      return theme.colors.text.heading;
  }
}};
`;

// src/ui/GlobalStyle.tsx
import { createGlobalStyle } from "styled-components";
var GlobalStyle = createGlobalStyle`
  ${({ $cssVariables = "" }) => $cssVariables}

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 100%;
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: ${({ theme }) => theme.typography.fonts.sans};
    font-size: ${({ theme }) => theme.typography.sizes.base};
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    color: ${({ theme }) => theme.colors.text.body};
    background-color: ${({ theme }) => theme.colors.background.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  h1, h2, h3, h4, h5, h6 {
    color: ${({ theme }) => theme.colors.text.heading};
    margin-top: 0;
    margin-bottom: ${({ theme }) => theme.spacing[2]};
    font-weight: ${({ theme }) => theme.typography.weights.semibold};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
  }

  p {
    margin-top: 0;
    margin-bottom: ${({ theme }) => theme.spacing[3]};
  }

  button, input, optgroup, select, textarea {
    font-family: inherit;
    font-size: 100%;
    line-height: inherit;
    margin: 0;
  }

  :focus-visible {
    outline: ${({ theme }) => `${theme.borders.focusRing.width} solid ${theme.borders.focusRing.color}`};
    outline-offset: ${({ theme }) => theme.borders.focusRing.offset};
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

// src/ui/index.ts
import {
  UIProvider,
  useLinkProps as useLinkProps8,
  useUI as useUI5
} from "core-react";
import {
  DS_ICON_ALIASES as DS_ICON_ALIASES2,
  DS_ICONS as DS_ICONS2,
  Icon as Icon21,
  iconNames as iconNames2,
  OUTLINE_COMPAT_ALIASES
} from "core-react/icons";
export {
  Accordion,
  AccordionContent,
  AccordionContext,
  AccordionItem,
  AccordionItemContext,
  AccordionProvider,
  AccordionTrigger,
  Alert,
  Autocomplete,
  Avatar,
  BackButton,
  Badge,
  Breadcrumb,
  BreadcrumbContainer,
  BreadcrumbItem,
  Button,
  ButtonBase,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  CarouselIndicator,
  CarouselItem,
  CarouselSlide,
  CheckField,
  Checkbox,
  ChoiceField,
  Col,
  Columns,
  ConfirmDialog,
  Container3 as Container,
  DEFAULT_AUTOCOMPLETE_LABELS,
  DS_ICONS2 as DS_ICONS,
  DS_ICON_ALIASES2 as DS_ICON_ALIASES,
  Dialog,
  Display,
  Divider,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  Dropdown,
  DropdownContext,
  DropdownDivider,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  EmptyState,
  Figure,
  FigureCaption,
  FileDropzone,
  Flex,
  Gallery,
  GalleryItem,
  GenericDropdownContext,
  GlobalStyle,
  Grid,
  HelperText,
  Icon21 as Icon,
  IconButton,
  Image,
  Input,
  InputAddon,
  InputGroup,
  Label,
  Lead,
  Link,
  ListGroup,
  ListGroupItem,
  Loading,
  MarkdownContent,
  MarkdownEditor,
  MarkdownViewer,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalRoot,
  MultiAutocomplete,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarContext,
  NavbarDropdown,
  NavbarDropdownDivider,
  NavbarDropdownHeader,
  NavbarDropdownItem,
  NavbarDropdownMenu,
  NavbarDropdownToggle,
  NavbarItem,
  NavbarLink,
  NavbarLinkBase,
  NavbarNav,
  NavbarToggle,
  OUTLINE_COMPAT_ALIASES,
  Pagination,
  Progress,
  Prose,
  Radio,
  Row,
  SegmentedControl,
  Select,
  SelectableCard,
  Sidebar,
  SidebarContext,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLink,
  SidebarNav,
  SidebarProvider,
  SidebarSection,
  SidebarToggle,
  Skeleton,
  SkeletonCircle,
  SkeletonGroup,
  SkeletonLine,
  SkeletonText,
  Slider,
  SliderField,
  StatCard,
  TRow,
  TabContent,
  TabList,
  TabTrigger,
  Table,
  Tabs,
  TabsContext,
  TagInput,
  Tbody,
  Td,
  Text,
  TextField,
  Textarea,
  TextareaField,
  Tfoot,
  Th,
  Thead,
  ThemeModeSwitcher,
  Title3 as Title,
  Toast,
  ToastContainer,
  Toggle,
  ToggleField,
  Tooltip,
  UIProvider,
  Video,
  filterAutocompleteOptions,
  highlightMatch,
  iconNames2 as iconNames,
  isSameText,
  normalizeSearch,
  parseMarkdown,
  renderMarkdownTokens,
  sliderMidpoint,
  sliderPercent,
  splitFreeValues,
  useAccordion,
  useAccordionItem,
  useDropdown,
  useGenericDropdown,
  useLinkProps8 as useLinkProps,
  useMarkdown,
  useNavbar,
  useSidebar,
  useTabs,
  useToast,
  useToastStore,
  useUI5 as useUI
};
//# sourceMappingURL=index.js.map