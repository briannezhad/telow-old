-- Table: public.woocommerce_connects

CREATE SEQUENCE IF NOT EXISTS public.woocommerce_connects_id_seq
    INCREMENT 1
    START 1
    MINVALUE 1
    NO MAXVALUE
    CACHE 1;

CREATE TABLE IF NOT EXISTS public.woocommerce_connects
(
    id integer NOT NULL DEFAULT nextval('woocommerce_connects_id_seq'::regclass),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    user_id text COLLATE pg_catalog."default" NOT NULL,
    instance_id uuid NOT NULL,
    shop_url text COLLATE pg_catalog."default",
    consumer_key text COLLATE pg_catalog."default",
    consumer_secret text COLLATE pg_catalog."default",
    CONSTRAINT woocommerce_connects_pkey PRIMARY KEY (id),
    CONSTRAINT woocommerce_connects_instance_id_key UNIQUE (instance_id),
    CONSTRAINT woocommerce_connects_instance_id_fkey FOREIGN KEY (instance_id)
        REFERENCES public.instances (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT woocommerce_connects_user_id_fkey FOREIGN KEY (user_id)
        REFERENCES public.authorizer_users (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS public.woocommerce_connects
    OWNER to postgres;

GRANT ALL ON TABLE public.woocommerce_connects TO postgres;