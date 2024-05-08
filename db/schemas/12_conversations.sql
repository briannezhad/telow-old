-- Table: public.conversations

CREATE TABLE IF NOT EXISTS public.conversations
(
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    instance_id uuid NOT NULL,
    user_id text COLLATE pg_catalog."default",
    messages json,
    CONSTRAINT conversations_pkey PRIMARY KEY (id),
    CONSTRAINT conversations_instance_id_fkey FOREIGN KEY (instance_id)
        REFERENCES public.instances (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT conversations_user_id_fkey FOREIGN KEY (user_id)
        REFERENCES public.authorizer_users (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS public.conversations
    OWNER to postgres;

GRANT ALL ON TABLE public.conversations TO postgres;