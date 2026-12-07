FROM python:3.14-slim@sha256:f57c4c23b985d95deea5bc5249e2f9c8a512b4cc9d5d3fd31900cbd2f5f0a604
ENV PYTHONDONTWRITEBYTECODE=1
COPY course /course
COPY modules /usr/local/lib/python3.14/site-packages
RUN chmod -R a=rX /course
USER 65534:65534
WORKDIR /work
