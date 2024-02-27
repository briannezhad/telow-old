-- Table: public.chats

-- DROP TABLE IF EXISTS public.chats;

CREATE SEQUENCE IF NOT EXISTS public.messages_id_seq
    INCREMENT 1
    START 1
    MINVALUE 1
    NO MAXVALUE
    CACHE 1;


CREATE TABLE IF NOT EXISTS public.chats
(
    id integer NOT NULL DEFAULT nextval('messages_id_seq'::regclass),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    user_id text COLLATE pg_catalog."default" NOT NULL,
    instance_id uuid NOT NULL,
    messages json,
    CONSTRAINT messages_pkey PRIMARY KEY (id),
    CONSTRAINT messages_instance_id_fkey FOREIGN KEY (instance_id)
        REFERENCES public.instances (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT messages_user_id_fkey FOREIGN KEY (user_id)
        REFERENCES public.authorizer_users (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE
)