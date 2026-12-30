CREATE TABLE orders (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    shop_id BIGINT NOT NULL REFERENCES shops(id),
    order_number INTEGER NOT NULL,
    request_id UUID NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    browser_id UUID NOT NULL,
    status TEXT NOT NULL DEFAULT 'created'
        CHECK (status IN (
            'created', 'accepted', 'in_progress', 'packed', 'completed',
            'rejected', 'cancelled'
        )),
    total INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (shop_id, order_number)
);

CREATE INDEX orders_browser_id_idx ON orders (browser_id);