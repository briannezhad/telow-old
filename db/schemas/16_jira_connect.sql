-- Table: public.jira_connect

-- DROP TABLE IF EXISTS public.jira_connect;

CREATE SEQUENCE IF NOT EXISTS public.jira_connects_id_seq
    INCREMENT 1
    START 1
    MINVALUE 1
    NO MAXVALUE
    CACHE 1;


CREATE TABLE IF NOT EXISTS public.jira_connect
(
    id integer NOT NULL DEFAULT nextval('jira_connects_id_seq'::regclass),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    instance_id uuid NOT NULL,
    project_id text COLLATE pg_catalog."default" NOT NULL,
    project_data json,
    user_id text COLLATE pg_catalog."default",
    CONSTRAINT jira_connect_pkey PRIMARY KEY (id),
    CONSTRAINT jira_connect_instance_id_fkey FOREIGN KEY (instance_id)
        REFERENCES public.instances (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT jira_connect_user_id_fkey FOREIGN KEY (user_id)
        REFERENCES public.authorizer_users (id) MATCH SIMPLE
        ON UPDATE CASCADE
        ON DELETE CASCADE
)