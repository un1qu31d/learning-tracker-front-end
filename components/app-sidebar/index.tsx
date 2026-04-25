import Link from "next/link";
import { ComponentProps } from "react";
import { ChevronDown, Home, Layers, LucideIcon } from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type ItemI = {
  title: string;
  url?: string;
  icon?: LucideIcon;
  items?: ItemI[];
};

// Menu items.
const items: ItemI[] = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Topics",
    url: "/topics",
    icon: Layers,
  },
];

function ItemButtonBody({ item }: { item: ItemI }) {
  return (
    <>
      {!!item.icon && <item.icon />}
      <span>{item.title}</span>
    </>
  );
}

function ItemButton({ item }: { item: ItemI }) {
  const className = "flex items-center gap-2 [&>svg]:size-4 [&>svg]:shrink-0";
  return item.url ? (
    <Link href={item.url} className={className}>
      <ItemButtonBody item={item} />
    </Link>
  ) : (
    <span className={className}>
      <ItemButtonBody item={item} />
    </span>
  );
}

function Item({ item, isSub = false }: { item: ItemI; isSub?: boolean }) {
  const ItemComp = isSub ? SidebarMenuSubItem : SidebarMenuItem;
  const ButtonComp = isSub ? SidebarMenuSubButton : SidebarMenuButton;

  return (
    <ItemComp>
      {item.items?.length ? (
        <Collapsible defaultOpen={false} className={`group/collapsible`}>
          <CollapsibleTrigger asChild>
            <ButtonComp>
              <ItemButton item={item} />
              <ChevronDown
                className={`ml-auto transition-transform group-data-[state=closed]/collapsible:!rotate-0 group-data-[state=open]/collapsible:rotate-180`}
              />
            </ButtonComp>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub className="me-0 pe-0">
              {item.items?.map((item) => (
                <Item key={item.title} item={item} isSub={true} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        <ButtonComp>
          <ItemButton item={item} />
        </ButtonComp>
      )}
    </ItemComp>
  );
}

export function AppSidebar(props: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <Item key={item.title} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
