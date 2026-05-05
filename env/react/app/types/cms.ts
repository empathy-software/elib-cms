interface DataItem {
    id: number;
    data_item_id: number | null;
    section_id: number | null;
    container_id: number | null;
    label: string;
    heading: string | null;
    body: string | null;
    image: string | null;
    image_width: number | null;
    image_height: number | null;
    video: string | null;
    audio: string | null;
    user_id: number;
    position: number;
    hidden: string | null;
    meta: string | null;
    stamp: string;
    data: DataItem[];
    export: boolean;
}

interface Exp {
    company: string;
    type: string;
    date: string;
    title: string;
    blurb: string;
    points: string;
}

interface Cert {
    title: string;
    value: string;
    body: string;
    stamp: string;
}

interface Edu {
    label: string;
    title: string;
    date: string;
}

/*
export interface Content {
  template: string;
  keywords?: string;
  description?: string;

  blurb?: DataItem;
  image?: DataItem;

  heading: DataItem;

  contact?: DataItem;
  statement?: DataItem;
  skills?: DataItem;
  interests?: DataItem;
  certs?: Cert[];
  experience?: Exp[];
  education?: Edu[];
}
 */

export interface Section {
    content: Content;
}

export interface Plugin {
    name: string;
    version: string;
    class_path?: string;
    class_name?: string;
    loader?: string;
    config?: string;
}

export interface ConfigObject {
    host: string;
    proto: Proto;
}

/* new types */

export type MenuItem = {
    id: number;
    data: number;
    hidden: string;
    label: string;
    stamp: number;
    blurb: string;
};

export type MenuData = {
    content: { sections: MenuItem[] };
    device: string;
    template: string;
};

interface DataItem {
    id: number;
    data_item_id: number | null;
    section_id: number | null;
    container_id: number | null;
    label: string;
    heading: string | null;
    body: string | null;
    image: string | null;
    image_width: number | null;
    image_height: number | null;
    video: string | null;
    audio: string | null;
    user_id: number;
    position: number;
    hidden: string | null;
    meta: string | null;
    stamp: string;
    data: DataItem[];
    export: boolean;
}

interface Contact {
    label: string;
    value: string;
    redacted?: boolean;
}

interface Exp {
    company: string;
    type: string;
    date: string;
    title: string;
    blurb: string;
    points: string;
}

interface Cert {
    title: string;
    value: string;
    body: string;
    stamp: string;
}

interface Edu {
    label: string;
    title: string;
    date: string;
}

export interface Content {
    template: string;
    keywords?: string;
    description?: string;
    blurb?: DataItem;
    image?: DataItem;
    heading: DataItem;
    body?: DataItem;
    contact?: Contact[];
    statement?: DataItem;
    skills?: DataItem;
    interests?: DataItem;
    certs?: Cert[];
    experience?: Exp[];
    education?: Edu[];
    announce?: DataItem;
    stamp: string;
}

export interface Section {
    content: Content;
}

export interface Plugin {
    name: string;
    version: string;
    class_path?: string;
    class_name?: string;
    loader?: string;
    config?: string;
}

export type Proto = 'http' | 'https';

export interface ConfigObject {
    host: string;
    proto: Proto;
    db_host: string;
    debugMode: boolean;
}

export interface User {
    id: number;
    username: string;
}

export type UpstreamErrorShape = {
    message: string;
    upstreamStatus?: number;
    upstreamBody?: unknown;
};

export type BodyAttrs = {
    id?: string;
    className?: string;
};

export type BodyAttrsContextValue = {
    setBodyAttrs: (attrs: BodyAttrs) => void;
};

export type FormType = 'email' | 'newsletter';

export interface FormNewsletter {
    [index: string]: string;
    first_name: string;
    last_name: string;
    email: string;
    captcha: string;
}

export interface FormEmail extends FormNewsletter {
    subject: string;
    body: string;
}

export interface ApiResponse {
    meta?: { code?: number; error_message?: string };
    data: {
        message: string;
        errors?: {
            [index: string]: string;
        };
    };
}