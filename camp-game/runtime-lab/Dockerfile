FROM python:3.14-slim@sha256:f57c4c23b985d95deea5bc5249e2f9c8a512b4cc9d5d3fd31900cbd2f5f0a604
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 MPLBACKEND=Agg MPLCONFIGDIR=/tmp/matplotlib
COPY requirements.lock.txt /opt/lab/requirements.lock.txt
RUN python -m pip install --no-cache-dir -r /opt/lab/requirements.lock.txt \
    && python -m pip download --only-binary=:all: --dest /wheelhouse -r /opt/lab/requirements.lock.txt \
    && chmod -R a=rX /wheelhouse /opt/lab
USER 65534:65534
WORKDIR /work
